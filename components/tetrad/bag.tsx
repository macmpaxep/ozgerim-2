// Клетчатая челночная сумка: рисунок в коде, чтобы не брать чужое фото.
export function Bag({ alt }: { alt: string }) {
  return (
    <svg viewBox="0 0 440 400" role="img" aria-label={alt} className="tk-bag">
      <defs>
        <pattern id="tk-plaid" width="88" height="88" patternUnits="userSpaceOnUse">
          <rect width="88" height="88" fill="#f3f1ea" />
          <g fill="#1b2126" opacity=".82">
            <rect x="6" width="13" height="88" /><rect x="25" width="5" height="88" /><rect x="70" width="5" height="88" />
            <rect y="6" width="88" height="13" /><rect y="25" width="88" height="5" /><rect y="70" width="88" height="5" />
          </g>
          <g fill="#c9302c" opacity=".85">
            <rect x="42" width="6" height="88" /><rect x="52" width="6" height="88" />
            <rect y="42" width="88" height="6" /><rect y="52" width="88" height="6" />
          </g>
        </pattern>
        <pattern id="tk-weave" width="4" height="4" patternUnits="userSpaceOnUse">
          <path d="M0 0h2v2H0zM2 2h2v2H2z" fill="#fff" opacity=".28" />
        </pattern>
      </defs>
      <path d="M196 128 L222 34 L318 132" fill="none" stroke="#1b2126" strokeWidth="11" strokeLinejoin="round" />
      <path d="M196 128 L222 34 L318 132" fill="none" stroke="#c9302c" strokeWidth="3" />
      {FACES.map(([d, tr, shade], i) => (
        <g key={d}>
          <clipPath id={`tk-c${i}`}><path d={d} /></clipPath>
          <g clipPath={`url(#tk-c${i})`}>
            <rect x="-300" y="-300" width="1200" height="1200" fill="url(#tk-plaid)" transform={tr} />
            <rect width="440" height="400" fill="url(#tk-weave)" />
            <rect width="440" height="400" fill="#0c1a22" opacity={shade} />
          </g>
          <path d={d} fill="none" stroke="#6c7074" strokeWidth="5" strokeLinejoin="round" />
        </g>
      ))}
      <path d={STRAP} fill="none" stroke="#1b2126" strokeWidth="12" strokeLinejoin="round" />
      <path d={STRAP} fill="none" stroke="#f3f1ea" strokeWidth="6" strokeDasharray="6 5" strokeLinejoin="round" />
      <path d={STRAP} fill="none" stroke="#c9302c" strokeWidth="2.5" strokeLinejoin="round" />
    </svg>
  );
}

// Верх, бок и лицевая сторона: контур, наклон клетки, затемнение.
const FACES: [string, string, number][] = [
  ["M40 152 L124 116 L404 130 L330 172 Z", "translate(0 10) skewX(-60) scale(1 .5)", 0.12],
  ["M330 172 L404 130 L404 322 L330 382 Z", "skewY(-30)", 0.28],
  ["M40 152 L330 172 L330 382 L40 352 Z", "skewY(4)", 0],
];
const STRAP = "M112 357 L112 157 L184 20 L254 167 L254 372";

export function Laptop({ alt }: { alt: string }) {
  return (
    <svg viewBox="0 0 440 400" role="img" aria-label={alt} className="tk-bag">
      <path d="M78 112 h264 a12 12 0 0 1 12 12 v186 H66 V124 a12 12 0 0 1 12-12z" fill="#14303f" />
      <rect x="82" y="128" width="256" height="166" rx="3" fill="#fff" />
      <g stroke="#dedfd3" strokeWidth="1.5">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => <path key={`v${i}`} d={`M${82 + i * 26} 128v166`} />)}
        {[1, 2, 3, 4, 5, 6].map((i) => <path key={`h${i}`} d={`M82 ${128 + i * 25}h256`} />)}
      </g>
      <path d="M112 128v166" stroke="#c9302c" strokeWidth="2" />
      <path d="M130 170h120M130 195h164M130 220h92" stroke="#14303f" strokeWidth="6" strokeLinecap="round" />
      <path d="M28 310h364l-16 26a10 10 0 0 1-9 5H53a10 10 0 0 1-9-5z" fill="#46606d" />
      <rect x="320" y="222" width="82" height="150" rx="14" fill="#14303f" stroke="#f5f2e8" strokeWidth="5" />
      <rect x="329" y="236" width="64" height="122" rx="5" fill="#fff" />
      <rect x="337" y="250" width="40" height="18" rx="6" fill="#dedfd3" />
      <rect x="345" y="276" width="40" height="26" rx="6" fill="#ee8a5e" />
      <rect x="337" y="310" width="34" height="18" rx="6" fill="#dedfd3" />
    </svg>
  );
}
