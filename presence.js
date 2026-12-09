/* presence.js: logged-in user-ke "online" dekhay.
   Je page-e user online gonno hobe (dashboard, quiz page ...) sei page-er </body>-er age ei line boshao:
   <script src="presence.js"></script>
   Login thakle proti 45 second-e Supabase-e heartbeat pathay. Tab hidden thakle pathay na. */
(function () {
  var URL = 'https://ftkpmxgmlcqngvacvghh.supabase.co';
  var KEY = 'sb_publishable_SYP9MBqlQKOnh6ha6RksSQ_17vdEMgv';
  var EVERY = 45000;

  function start() {
    if (!window.supabase) return;
    var c = window.supabase.createClient(URL, KEY, {
      auth: { persistSession: true, autoRefreshToken: false, detectSessionInUrl: false }
    });
    var busy = false;
    async function ping() {
      if (document.hidden || busy) return;
      busy = true;
      try {
        var r = await c.auth.getSession();
        if (r.data && r.data.session) await c.rpc('touch_presence');
      } catch (e) { /* offline hole chup chap theke jabe */ }
      busy = false;
    }
    ping();
    setInterval(ping, EVERY);
    document.addEventListener('visibilitychange', ping);
    window.addEventListener('online', ping);
    window.addEventListener('focus', ping);
  }

  if (window.supabase) { start(); return; }
  var s = document.createElement('script');
  s.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.110.1/dist/umd/supabase.js';
  s.onload = start;
  document.head.appendChild(s);
})();
