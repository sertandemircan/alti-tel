# TONEL · Android 11+ · v4.7.1 test adayı

WebView için sekiz yerel sayfa ve 23 dosya eşlemesi kontrol edildi. Bu kontrol fiziksel telefon veya Gradle derlemesi değildir. Ağ bağlantısı, canlı satış kataloğu ve dosya indirme işlemleri web sürümüyle eşdeğer değildir; dosyalar için sistem seçicisi ayrıca denenmelidir.

This Android port packages the bilingual tuner and metronome locally in a WebView. Only microphone capture is requested. There is no Internet permission. Small local preferences are stored by WebView.

Generate with `python3 make_android.py` at the repository root, then open AndroidApp in Android Studio. Use JDK 17, Android SDK 36 and Gradle 8.13. Run `gradle -p AndroidApp assembleDebug bundleRelease`.

The Android workflow creates a debug APK and an unsigned AAB. Download the artifacts from a successful Actions run. The debug key is temporary. Never publish a debug build. Signing and store submission require a verified Play developer account, an owner-controlled upload key and a final application ID. Keep signing keys outside Git.

Before release test actual microphone access, permission denial and recovery, silence, reference pitch, metronome timing, offline startup, audio routes, backgrounding and screen rotation on physical Android devices.
