const sb=supabase.createClient('https://ftkpmxgmlcqngvacvghh.supabase.co','sb_publishable_SYP9MBqlQKOnh6ha6RksSQ_17vdEMgv');
const SUB={mdc:'MDC · Political Economy',vac:'VAC · Understanding India',sec:'SEC · Education',physical:'Physical Education'};
const $=id=>document.getElementById(id);
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
document.head.appendChild(el('style',0,`*{box-sizing:border-box}body{margin:0;min-height:100vh;color:#f4f6ff;font:15px 'Plus Jakarta Sans',sans-serif;background:radial-gradient(120% 55% at 0 0,rgba(124,58,237,.38),transparent 60%),radial-gradient(90% 50% at 100% 100%,rgba(0,180,216,.28),transparent 60%),#070a1c;background-attachment:fixed}
main{max-width:640px;margin:auto;padding:calc(16px + env(safe-area-inset-top)) 16px 40px}a{color:#9aa6cf;text-decoration:none}
.card{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14);border-radius:20px;padding:16px;margin:12px 0}
input,select,textarea{width:100%;padding:12px;margin:5px 0;border-radius:12px;border:1px solid rgba(255,255,255,.16);background:#11152e;color:#fff;font:inherit}
.row{display:flex;gap:10px;align-items:center}input[type=radio],input[type=checkbox]{width:22px;height:22px;flex:none;accent-color:#10d17f}
button{padding:13px 20px;border:0;border-radius:15px;font:800 15px 'Plus Jakarta Sans',sans-serif;color:#fff;background:linear-gradient(135deg,#a855f7,#ff4d6d);cursor:pointer}button:disabled{opacity:.5}
.ok{background:#0b9f65}.no{background:#c7364f}.mute{color:#9aa6cf}.good{color:#10d17f;font-weight:800}`));
async function session(){const s=(await sb.auth.getSession()).data.session;if(!s)document.querySelector('main').replaceChildren(el('div','card','Age dashboard theke login korun.'),Object.assign(el('a',0,'← Dashboard'),{href:'index.html'}));return s}
