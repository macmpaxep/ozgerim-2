-- Розыгрыш ÖZGERIM: участники, заказы, номера. Проект Supabase ozgerim-promo.
-- Таблицы закрыты полностью (RLS без политик). Сайт работает только через функции ниже,
-- поэтому секретный ключ на хостинге не нужен. Пароль админки задаётся в SQL Editor:
--   select set_admin_password('ваш длинный пароль');

create extension if not exists pgcrypto with schema extensions;

create table participants (
  id bigint generated always as identity primary key,
  phone text not null unique,
  name text not null,
  city text not null default '',
  code text not null unique,
  login_hash text,
  fail_count int not null default 0,
  locked_until timestamptz,
  created_at timestamptz not null default now()
);

create table orders (
  id bigint generated always as identity primary key,
  participant_id bigint not null references participants(id),
  qty int not null check (qty between 1 and 100),
  ref_id bigint references participants(id),
  status text not null default 'pending' check (status in ('pending','paid','refunded')),
  created_at timestamptz not null default now(),
  paid_at timestamptz,
  check (ref_id is null or ref_id <> participant_id)
);

create table numbers (
  number bigint generated always as identity primary key,
  participant_id bigint not null references participants(id),
  order_id bigint not null references orders(id),
  kind text not null check (kind in ('book','ref')),
  friend_id bigint references participants(id),
  void boolean not null default false
);
-- за одного друга — только один действующий номер
create unique index numbers_one_per_friend on numbers (participant_id, friend_id) where kind = 'ref' and not void;

create table sessions (
  token_hash text primary key,
  participant_id bigint references participants(id),
  is_admin boolean not null default false,
  expires_at timestamptz not null
);

create table settings (
  id boolean primary key default true check (id),
  sold int not null default 0 check (sold >= 0),
  admin_hash text,
  admin_fail_count int not null default 0,
  admin_locked_until timestamptz,
  registry_made_at timestamptz,
  registry_public boolean not null default false
);
insert into settings default values;

create table registry (number bigint primary key, last4 text not null);

alter table participants enable row level security;
alter table orders enable row level security;
alter table numbers enable row level security;
alter table sessions enable row level security;
alter table settings enable row level security;
alter table registry enable row level security;

-- ---------- служебные функции (снаружи недоступны) ----------

create function norm_phone(p text) returns text language sql immutable set search_path = public as $$
  select case
    when length(d) = 11 and left(d,1) = '8' then '7' || substr(d,2)
    when length(d) = 10 then '7' || d
    else d end
  from (select regexp_replace(coalesce(p,''), '\D', '', 'g') as d) x
$$;

create function hash_token(t text) returns text language sql immutable set search_path = public, extensions as $$
  select encode(extensions.digest(coalesce(t,''), 'sha256'), 'hex')
$$;

create function new_token() returns text language sql volatile set search_path = public, extensions as $$
  select encode(extensions.gen_random_bytes(32), 'hex')
$$;

create function new_promo_code() returns text language plpgsql volatile set search_path = public, extensions as $$
declare a constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; c text; b bytea;
begin
  loop
    b := extensions.gen_random_bytes(6); c := '';
    for i in 0..5 loop c := c || substr(a, (get_byte(b,i) % 32) + 1, 1); end loop;
    exit when not exists (select 1 from participants where code = c);
  end loop;
  return c;
end $$;

create function issue_login_code(p_id bigint) returns text language plpgsql volatile set search_path = public, extensions as $$
declare c text; b bytea := extensions.gen_random_bytes(4);
begin
  c := lpad((((get_byte(b,0)::bigint << 24) + (get_byte(b,1) << 16) + (get_byte(b,2) << 8) + get_byte(b,3)) % 1000000)::text, 6, '0');
  update participants set login_hash = extensions.crypt(c, extensions.gen_salt('bf')), fail_count = 0, locked_until = null where id = p_id;
  delete from sessions where participant_id = p_id;
  return c;
end $$;

create function require_admin(p_token text) returns void language plpgsql set search_path = public as $$
begin
  if not exists (select 1 from sessions where token_hash = hash_token(p_token) and is_admin and expires_at > now()) then
    raise exception 'NO_ADMIN';
  end if;
end $$;

-- участник с хотя бы одной неотменённой книгой
create function is_active(p_id bigint) returns boolean language sql stable set search_path = public as $$
  select exists (select 1 from numbers where participant_id = p_id and kind = 'book' and not void)
$$;

create function valid_numbers() returns setof numbers language sql stable set search_path = public as $$
  select n.* from numbers n where not n.void and is_active(n.participant_id)
$$;

create function friend_counts() returns table (participant_id bigint, friends bigint) language sql stable set search_path = public as $$
  select n.participant_id, count(*) from valid_numbers() n where n.kind = 'ref' group by 1
$$;

create function mask_name(p text) returns text language sql immutable set search_path = public as $$
  select case when length(w) <= 2 then left(w,1) || '***' else left(w,1) || '***' || right(w,1) end
  from (select split_part(btrim(p), ' ', 1) as w) x
$$;

create function grant_ref_number(p_order bigint) returns void language plpgsql set search_path = public as $$
declare o orders;
begin
  select * into o from orders where id = p_order;
  if o.ref_id is null or o.status <> 'paid' or o.ref_id = o.participant_id or not is_active(o.ref_id) then return; end if;
  insert into numbers (participant_id, order_id, kind, friend_id)
  values (o.ref_id, o.id, 'ref', o.participant_id)
  on conflict do nothing;
end $$;

create function confirm_order(p_order bigint) returns json language plpgsql set search_path = public as $$
declare o orders; login text; first_time boolean;
begin
  select * into o from orders where id = p_order for update;
  if o.id is null or o.status <> 'pending' then return json_build_object('error','Заказ не найден или уже обработан'); end if;
  if (now() at time zone 'Asia/Almaty')::date > date '2027-05-01' then
    return json_build_object('error','Период покупок закончился 1 мая 2027 года');
  end if;
  update orders set status = 'paid', paid_at = now() where id = o.id;
  insert into numbers (participant_id, order_id, kind) select o.participant_id, o.id, 'book' from generate_series(1, o.qty);
  perform grant_ref_number(o.id);
  select login_hash is null into first_time from participants where id = o.participant_id;
  if first_time then login := issue_login_code(o.participant_id); end if;
  return json_build_object('ok', true, 'login_code', login,
    'phone', (select phone from participants where id = o.participant_id),
    'numbers', (select json_agg(number order by number) from numbers where order_id = o.id and kind = 'book'));
end $$;

-- ---------- открытые функции ----------

create function public_stats() returns json language sql stable security definer set search_path = public as $$
  select json_build_object(
    'sold', (select sold from settings),
    'registry_public', (select registry_public from settings),
    'top', coalesce((select json_agg(json_build_object('name', mask_name(p.name), 'friends', f.friends) order by f.friends desc, p.id)
      from (select * from friend_counts() order by friends desc, participant_id limit 10) f
      join participants p on p.id = f.participant_id), '[]'::json))
$$;

create function public_registry() returns json language sql stable security definer set search_path = public as $$
  select case when (select registry_public from settings)
    then coalesce((select json_agg(json_build_array(number, last4) order by number) from registry), '[]'::json)
    else '[]'::json end
$$;

create function participant_login(p_phone text, p_code text) returns json language plpgsql security definer set search_path = public, extensions as $$
declare p participants; t text; bad constant json := json_build_object('error','Неверный номер или код');
begin
  select * into p from participants where phone = norm_phone(p_phone) for update;
  if p.id is null or p.login_hash is null then return bad; end if;
  if p.locked_until > now() then return json_build_object('error','Слишком много попыток. Подождите 15 минут.'); end if;
  if extensions.crypt(coalesce(p_code,''), p.login_hash) <> p.login_hash then
    update participants set fail_count = case when fail_count >= 4 then 0 else fail_count + 1 end,
      locked_until = case when fail_count >= 4 then now() + interval '15 minutes' else locked_until end where id = p.id;
    return bad;
  end if;
  update participants set fail_count = 0, locked_until = null where id = p.id;
  t := new_token();
  insert into sessions values (hash_token(t), p.id, false, now() + interval '30 days');
  return json_build_object('token', t);
end $$;

create function participant_cabinet(p_token text) returns json language plpgsql security definer set search_path = public as $$
declare pid bigint; mine bigint;
begin
  select participant_id into pid from sessions where token_hash = hash_token(p_token) and not is_admin and expires_at > now();
  if pid is null then return null; end if;
  select coalesce((select friends from friend_counts() where participant_id = pid), 0) into mine;
  return json_build_object(
    'name', (select name from participants where id = pid),
    'code', (select code from participants where id = pid),
    'numbers', coalesce((select json_agg(json_build_object('number', number, 'kind', kind) order by number) from valid_numbers() where participant_id = pid), '[]'::json),
    'friends', mine,
    'rank', case when mine = 0 then null else 1 + (select count(*) from friend_counts() where friends > mine) end,
    'sold', (select sold from settings));
end $$;

create function end_session(p_token text) returns void language sql security definer set search_path = public as $$
  delete from sessions where token_hash = hash_token(p_token)
$$;

-- ---------- админка ----------

create function set_admin_password(p_password text) returns void language plpgsql security definer set search_path = public, extensions as $$
begin
  if length(coalesce(p_password,'')) < 10 then raise exception 'Пароль — не короче 10 символов'; end if;
  update settings set admin_hash = extensions.crypt(p_password, extensions.gen_salt('bf', 10)), admin_fail_count = 0, admin_locked_until = null where id;
  delete from sessions where is_admin;
end $$;

create function admin_login(p_password text) returns json language plpgsql security definer set search_path = public, extensions as $$
declare s settings; t text;
begin
  select * into s from settings for update;
  if s.admin_hash is null then return json_build_object('error','Пароль админки ещё не задан'); end if;
  if s.admin_locked_until > now() then return json_build_object('error','Слишком много попыток. Подождите 15 минут.'); end if;
  if extensions.crypt(coalesce(p_password,''), s.admin_hash) <> s.admin_hash then
    update settings set admin_fail_count = case when admin_fail_count >= 4 then 0 else admin_fail_count + 1 end,
      admin_locked_until = case when admin_fail_count >= 4 then now() + interval '15 minutes' else admin_locked_until end where id;
    return json_build_object('error','Неверный пароль');
  end if;
  update settings set admin_fail_count = 0 where id;
  delete from sessions where expires_at < now();
  t := new_token();
  insert into sessions values (hash_token(t), null, true, now() + interval '12 hours');
  return json_build_object('token', t);
end $$;

create function admin_overview(p_token text) returns json language plpgsql security definer set search_path = public as $$
begin
  perform require_admin(p_token);
  return json_build_object(
    'sold', (select sold from settings),
    'paid_books', (select coalesce(sum(qty),0) from orders where status = 'paid'),
    'registry_made_at', (select registry_made_at from settings),
    'registry_public', (select registry_public from settings),
    'registry_count', (select count(*) from registry),
    'participants', coalesce((select json_agg(json_build_object(
        'id', p.id, 'name', p.name, 'phone', p.phone, 'city', p.city, 'code', p.code,
        'numbers', coalesce((select json_agg(n.number order by n.number) from valid_numbers() n where n.participant_id = p.id), '[]'::json),
        'friends', coalesce((select friends from friend_counts() f where f.participant_id = p.id), 0)
      ) order by p.id desc) from participants p), '[]'::json),
    'orders', coalesce((select json_agg(json_build_object(
        'id', o.id, 'name', p.name, 'phone', p.phone, 'qty', o.qty, 'status', o.status,
        'ref_code', r.code, 'created_at', o.created_at, 'paid_at', o.paid_at) order by o.id desc)
      from orders o join participants p on p.id = o.participant_id left join participants r on r.id = o.ref_id), '[]'::json));
end $$;

create function admin_add_order(p_token text, p_name text, p_phone text, p_city text, p_qty int, p_ref_code text, p_paid boolean)
returns json language plpgsql security definer set search_path = public as $$
declare ph text := norm_phone(p_phone); pid bigint; rid bigint; oid bigint; rc text := upper(btrim(coalesce(p_ref_code,'')));
begin
  perform require_admin(p_token);
  if length(btrim(coalesce(p_name,''))) < 2 then return json_build_object('error','Укажите имя'); end if;
  if length(ph) < 11 then return json_build_object('error','Укажите телефон с кодом страны'); end if;
  if p_qty is null or p_qty < 1 or p_qty > 100 then return json_build_object('error','Количество книг — от 1 до 100'); end if;
  if rc <> '' then
    select id into rid from participants where code = rc;
    if rid is null then return json_build_object('error','Промокод не найден'); end if;
  end if;
  select id into pid from participants where phone = ph;
  if rid is not null and rid = pid then return json_build_object('error','Себя пригласить нельзя: это промокод самого покупателя'); end if;
  if pid is null then
    insert into participants (phone, name, city, code)
    values (ph, btrim(p_name), btrim(coalesce(p_city,'')), new_promo_code()) returning id into pid;
  end if;
  insert into orders (participant_id, qty, ref_id) values (pid, p_qty, rid) returning id into oid;
  if p_paid then return confirm_order(oid); end if;
  return json_build_object('ok', true);
end $$;

create function admin_confirm(p_token text, p_order bigint) returns json language plpgsql security definer set search_path = public as $$
begin
  perform require_admin(p_token);
  return confirm_order(p_order);
end $$;

-- возврат (или отмена неоплаченного): номера заказа аннулируются
create function admin_refund(p_token text, p_order bigint) returns json language plpgsql security definer set search_path = public as $$
declare o orders; other record;
begin
  perform require_admin(p_token);
  select * into o from orders where id = p_order for update;
  if o.id is null or o.status = 'refunded' then return json_build_object('error','Заказ не найден или уже отменён'); end if;
  update orders set status = 'refunded' where id = o.id;
  update numbers set void = true where order_id = o.id;
  -- если друг купил по этому же коду ещё раз, бонусный номер переходит на другой его заказ
  for other in select id from orders where participant_id = o.participant_id and ref_id is not null and status = 'paid' order by id loop
    perform grant_ref_number(other.id);
  end loop;
  return json_build_object('ok', true);
end $$;

create function admin_new_code(p_token text, p_participant bigint) returns json language plpgsql security definer set search_path = public as $$
declare c text; ph text;
begin
  perform require_admin(p_token);
  select phone into ph from participants where id = p_participant;
  if ph is null then return json_build_object('error','Участник не найден'); end if;
  c := issue_login_code(p_participant);
  return json_build_object('ok', true, 'login_code', c, 'phone', ph);
end $$;

create function admin_set_sold(p_token text, p_sold int) returns json language plpgsql security definer set search_path = public as $$
begin
  perform require_admin(p_token);
  if p_sold is null or p_sold < 0 then return json_build_object('error','Введите число не меньше нуля'); end if;
  update settings set sold = p_sold where id;
  return json_build_object('ok', true);
end $$;

-- реестр — снимок на момент формирования; публикуется отдельной кнопкой
create function admin_make_registry(p_token text) returns json language plpgsql security definer set search_path = public as $$
begin
  perform require_admin(p_token);
  delete from registry where true;
  insert into registry select n.number, right(p.phone, 4) from valid_numbers() n join participants p on p.id = n.participant_id;
  update settings set registry_made_at = now(), registry_public = false where id;
  return json_build_object('ok', true);
end $$;

create function admin_publish_registry(p_token text, p_public boolean) returns json language plpgsql security definer set search_path = public as $$
begin
  perform require_admin(p_token);
  update settings set registry_public = p_public where id;
  return json_build_object('ok', true);
end $$;

create function admin_registry(p_token text) returns json language plpgsql security definer set search_path = public as $$
begin
  perform require_admin(p_token);
  return coalesce((select json_agg(json_build_array(number, last4) order by number) from registry), '[]'::json);
end $$;

-- ---------- права ----------
revoke all on all tables in schema public from anon, authenticated;
revoke execute on all functions in schema public from public, anon, authenticated;
alter default privileges in schema public revoke execute on functions from public, anon, authenticated;
grant execute on function
  public_stats(), public_registry(), participant_login(text,text), participant_cabinet(text), end_session(text),
  admin_login(text), admin_overview(text), admin_add_order(text,text,text,text,int,text,boolean),
  admin_confirm(text,bigint), admin_refund(text,bigint), admin_new_code(text,bigint), admin_set_sold(text,int),
  admin_make_registry(text), admin_publish_registry(text,boolean), admin_registry(text)
to anon;

-- Пока нет хостинга в Казахстане, участники ведутся на Mac (lib/promo-local.ts): функции с данными
-- покупателей закрыты. Чтобы вернуть кабинет, снова выдайте на них grant execute ... to anon.
revoke execute on function
  public_registry(), participant_login(text,text), participant_cabinet(text),
  admin_add_order(text,text,text,text,int,text,boolean), admin_confirm(text,bigint), admin_refund(text,bigint),
  admin_new_code(text,bigint), admin_make_registry(text), admin_publish_registry(text,boolean), admin_registry(text)
from anon;
