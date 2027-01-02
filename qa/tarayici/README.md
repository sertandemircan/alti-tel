# TONEL 4.7.2 • Chromium / Playwright
Each script serves the supplied unpacked app folder under a local loopback project path. Use an offline test profile only. No audio hardware, publication or external accounts required. Tests instrument mic capture or inspect Web Audio state; Chromium is muted. Width tests are viewport emulation, **not** physical device, Safari, Android WebView or store approval. The Tones catalog JSON is online-only and its failed request in offline mode is intentional; HTML still opens.

Requirements: Python 3.12, Playwright Python with Chromium, reportlab (only for PDF). Set CHROME to a local Chromium executable if not using the Chromium shipped with Playwright. Original run used headless Chromium 158 and port 8211. Set PORT if that loopback port is in use. Pass app root with index.html; run sequentially:

    python3 -m pip install playwright reportlab
    python3 -m playwright install chromium
    for f in nav metro practice micstable permission worker pdf width; do python3 "$f.py" /absolute/path/to/app || exit 1; done

nav checks six page flows. metro requires real elapsed time and an unsuspended headless browser; practice checks timed routines, the old bookmark, Settings export, cancellation, confirmed restore, and malformed input rejection. micstable injects a continuous 110 Hz calibration MediaStream using the same AudioContext clock as the tuner; permission simulates error and grant responses. worker records a built-in live preview worker result and playback state, not listening quality. pdf produces a temporary 2-page non-musical fixture, imports and checks it offline. width prints page-level layout findings in Turkish and English and an offline navigation report; optionally set QA_SCREENSHOTS=1 for screenshots. Review console, ERROR and FAIL messages as well as exit codes.
