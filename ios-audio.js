// Altı Tel v2.4 — iOS Silent Mode Bypass (audioSession) & Screen Wake Lock helper
(function (root) {
  let wakeSentinel = null;
  let wantWake = false;

  function enablePlaybackSession() {
    try {
      if (typeof navigator !== 'undefined' && navigator.audioSession && 'type' in navigator.audioSession) {
        if (navigator.audioSession.type !== 'playback') navigator.audioSession.type = 'playback';
      }
    } catch {}
  }

  async function requestWakeLock() {
    wantWake = true;
    try {
      if (typeof navigator !== 'undefined' && navigator.wakeLock && typeof navigator.wakeLock.request === 'function') {
        if (!wakeSentinel || wakeSentinel.released) {
          const next = await navigator.wakeLock.request('screen');
          if (!wantWake || (wakeSentinel && !wakeSentinel.released && wakeSentinel !== next)) {
            await next.release();
            return;
          }
          wakeSentinel = next;
          next.addEventListener?.('release', () => { if (wakeSentinel === next) wakeSentinel = null; });
        }
      }
    } catch {}
  }

  function releaseWakeLock() {
    wantWake = false;
    try {
      if (wakeSentinel && typeof wakeSentinel.release === 'function') {
        wakeSentinel.release().catch(() => {});
      }
      wakeSentinel = null;
    } catch {}
  }

  if (typeof document !== 'undefined' && document.addEventListener) {
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && wantWake) requestWakeLock();
    });
  }

  const API = { enablePlaybackSession, requestWakeLock, releaseWakeLock };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else root.ALTITEL_IOS = API;
})(typeof window !== 'undefined' ? window : globalThis);
