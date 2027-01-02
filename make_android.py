"""Prepare an offline Android project. Run from the repository root with Python 3."""
from pathlib import Path
from shutil import copyfile
import re

root = Path("AndroidApp")
src = root / "src/main"
assets = src / "assets"
for folder in (assets, src/"java", src/"res/drawable-nodpi"):
    folder.mkdir(parents=True, exist_ok=True)

# The WebView's explicit filename-to-MIME map is the single packaging list.
activity = Path("MainActivity.java").read_text(encoding="utf-8")
names = set(re.findall(r'Map[.]entry\("([a-zA-Z0-9_.-]+)","[^"]+"\)', activity))
if not {"index.html", "pitch.js", "band.js", "tonlar.json", "pdf.worker.min.mjs"} <= names:
    raise ValueError("Incomplete WebView asset map")
for name in sorted(names):
    if not name.endswith(".html"):
        copyfile(name, assets/name)
        continue
    page = Path(name).read_text(encoding="utf-8")
    # Files are embedded, not installed by a browser. Keep a single privacy link.
    page = page.replace('<link rel="manifest" href="app.webmanifest">', '')
    if name == "index.html":
        page, marker, _ = page.partition("if('serviceWorker'in navigator)")
        if not marker:
            raise ValueError("Cannot find browser-only service worker block")
        page += """window.stopStudio=stop;
offline=true;render();
</script></html>"""
        page = page.replace("Kullanım ve ana ekrana ekleme|How to use and install","Kullanım|How to use")
        page = re.sub(r"<p>iPhone:.*?</p>", "", page)
        page = page.replace("Tarayıcıdan mikrofon izni ver","Ayarlar’dan mikrofon izni ver")
    elif name == "tonlar.html":
        # The packaged catalog is local. Publication and purchasing need a browser.
        page = page.replace('href="./"', 'href="index.html"')
        page = page.replace('</style>', 'a[href="#studio"], #studio, #shop a[href^="https:"] {display:none!important}</style>', 1)
        page = page.replace('<main id="shop">', '<main id="shop"><p>Çevrimdışı katalog. Satın alma ve yayınlama için web sürümünü kullan.</p>')
    elif name == "settings.html":
        page = page.replace('</style>', '#exportBtn{display:none!important}</style>',1)
        page = re.sub(r'data-t="[^"]*Data backup"', 'data-t="JSON yedeğini geri yükle|Restore JSON backup"',page)
        page = re.sub(r'data-t="[^"]*Save your settings[^"]*"', 'data-t="Web sürümünden aldığın JSON yedeğini seç, bölümleri kontrol et ve geri yükle.|Select a JSON backup from the web version, review the sections, then restore."', page)
        page = re.sub(r'data-t="[^"]*PDF, ses [^"]*"', 'data-t="PDF, ses dosyaları ve ton taslakları dahil değildir. Yedek indirmek için web sürümünü kullan.|PDFs, audio and tone drafts are not included. Use the web version to download a backup."', page)
    elif name == "tabs.html":
        page = page.replace('</style>', '#downloadWave{display:none!important}</style>',1)
        page = page.replace('<a id="downloadWave"', '<small data-t="WAV indirme yalnızca web sürümünde kullanılabilir.|WAV downloads are available in the web version only."></small><a id="downloadWave"')
    for ref in re.findall(r'(?:href|src)="([^"]+)"',page):
        path = ref.split('#',1)[0]
        if path and not path.startswith(('https:', 'data:', 'blob:')) and path not in names:
            raise ValueError(f"{name}: missing Android resource: {path}")
    (assets/name).write_text(page,encoding="utf-8")
copyfile("icon.png",src/"res/drawable-nodpi/app_icon.png")
copyfile("MainActivity.java",src/"java/MainActivity.java")
(root/"settings.gradle").write_text("""
pluginManagement { repositories { google(); mavenCentral(); gradlePluginPortal() } }
dependencyResolutionManagement { repositories { google(); mavenCentral() } }
rootProject.name = 'AltiTel'
""")
(root/"build.gradle").write_text("""
plugins { id 'com.android.application' version '8.13.2' }
android {
    namespace 'com.sertandemircan.altitel'
    compileSdk 36
    defaultConfig {
        applicationId 'com.sertandemircan.altitel'
        minSdk 30
        targetSdk 36
        versionCode 21
        versionName '4.7.2'
    }
    compileOptions {
        sourceCompatibility JavaVersion.VERSION_17
        targetCompatibility JavaVersion.VERSION_17
    }
}
""")
(src/"AndroidManifest.xml").write_text("""<manifest xmlns:android="http://schemas.android.com/apk/res/android">
<uses-permission android:name="android.permission.RECORD_AUDIO"/>
<uses-feature android:name="android.hardware.microphone" android:required="false"/>
<application android:theme="@android:style/Theme.Material.NoActionBar" android:icon="@drawable/app_icon" android:label="TONEL" android:allowBackup="false" android:usesCleartextTraffic="false">
<activity android:name=".MainActivity" android:exported="true">
<intent-filter>
<action android:name="android.intent.action.MAIN"/>
<category android:name="android.intent.category.LAUNCHER"/>
</intent-filter>
</activity>
</application>
</manifest>""",encoding="utf-8")
