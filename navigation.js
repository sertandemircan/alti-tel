// Safari can return a pre-import view from its back/forward cache. Do not let
// its in-memory tempo or scores overwrite the settings just imported.
(() => {
 const key = 'tonel-restore';
 let initial;
 try { initial = sessionStorage.getItem(key); } catch { return; }
 window.addEventListener('pageshow', event => {
  if (!event.persisted) return;
  try { if (initial !== sessionStorage.getItem(key)) location.reload(); } catch {}
 });
})();
