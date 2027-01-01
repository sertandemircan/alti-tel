// TONEL v4.7.1 — iOS Audio Session (playback / play-and-record), AudioContext fallback & Screen Wake Lock
(function (root) {
  let wakeSentinel = null;
  let wantWake = false;

  function setAudioSession(type) {
    try {
      if (typeof navigator !== 'undefined' && navigator.audioSession && 'type' in navigator.audioSession) {
        if (navigator.audioSession.type !== type) navigator.audioSession.type = type;
      }
    } catch {}
  }

  function enablePlaybackSession() {
    setAudioSession('playback');
  }

  function enableRecordSession() {
    setAudioSession('play-and-record');
  }

  function createAudioContext(opts) {
    const AC = root.AudioContext || root.webkitAudioContext;
    if (!AC) throw new Error('Web Audio API unavailable');
    let ctx;
    try { ctx = opts ? new AC(opts) : new AC(); } catch { ctx = new AC(); }
    if (ctx && typeof ctx.addEventListener === 'function') {
      ctx.addEventListener('statechange', () => {
        if (ctx.state === 'interrupted' && !document?.hidden) {
          ctx.resume().catch(() => {});
        }
      });
    }
    return ctx;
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

  const API = { setAudioSession, enablePlaybackSession, enableRecordSession, createAudioContext, requestWakeLock, releaseWakeLock };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else root.ALTITEL_IOS = API;
})(typeof window !== 'undefined' ? window : globalThis);
