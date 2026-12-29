// Режим проверки: ссылка с ?test=1 выключает Meta Pixel в этом браузере, ?test=0 включает обратно.
// Нужен владельцам сайта, чтобы их собственные нажатия не попадали в результаты рекламы.
export const TEST_KEY = "oz_test";

declare global {
  interface Window {
    __ozTest?: boolean;
  }
}

function detect(): boolean {
  if (typeof window.__ozTest === "boolean") return window.__ozTest;
  const param = new URLSearchParams(window.location.search).get("test");
  let on = param === "1";
  try {
    if (param === "1") window.localStorage.setItem(TEST_KEY, "1");
    else if (param === "0") window.localStorage.removeItem(TEST_KEY);
    else on = window.localStorage.getItem(TEST_KEY) === "1";
  } catch {
    /* хранилище закрыто: режим действует только на этой странице */
  }
  window.__ozTest = on;
  return on;
}

export const isTestMode = () => typeof window !== "undefined" && detect();

// Та же проверка для встроенного скрипта пикселя: он может сработать раньше остального кода.
export const TEST_MODE_SCRIPT = `(function(){if(typeof window.__ozTest==="boolean")return window.__ozTest;
var p=new URLSearchParams(location.search).get("test"),on=p==="1";
try{if(p==="1")localStorage.setItem("${TEST_KEY}","1");else if(p==="0")localStorage.removeItem("${TEST_KEY}");
else on=localStorage.getItem("${TEST_KEY}")==="1"}catch(e){}
return window.__ozTest=on})()`;
