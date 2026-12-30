> Arşiv: Bu dosya 4.3 önizlemesini anlatıyor. 4.4 değişiklikleri için [Studio Sound](STUDIO-SOUND.md) belgesine bak.

# 4.3.0 audio preview
Native render rates: 24, 44.1, 48 kHz. Live defaults to 44.1 kHz. External mono samples now target 48 kHz with legacy stored samples migrated on read. Built-in samples are still 24 kHz source material; stereo guitar/pad rendering is retained, not true stereo sample import. No new recordings included. Device listening, full-length exports and comprehensive regression tests remain pending.
Tests run: test.cjs, smoke.cjs, tone-tests.cjs, audio-preview-tests.cjs (one-bar clean stems at three rates).
