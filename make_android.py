"""Prepare an offline Android project. Run from the repository root with Python 3."""
from pathlib import Path
from shutil import copyfile

root = Path("AndroidApp")
src = root / "src/main"
assets = src / "assets"
for folder in (assets,src/"java",src/"res/drawable-nodpi"):
    folder.mkdir(parents=True,exist_ok=True)
for name in ("band.js","sample-loader.js","tabs.html","exercises.html","exercises-data.js","theory.html","theory-data.js","practice.html","ear.html","pdf.min.mjs","pdf.worker.min.mjs","PDFJS-LICENSE.txt","privacy.html","ios-audio.js","pitch.js","logo.svg","small.png"):
    copyfile(name, assets/name)
copyfile("icon.png",src/"res/drawable-nodpi/app_icon.png")
copyfile("MainActivity.java",src/"java/MainActivity.java")
page = Path("index.html").read_text(encoding="utf-8")
assert "if('serviceWorker'in navigator)" in page
page = page.split("if('serviceWorker'in navigator)")[0]
page += """window.stopStudio=stop;
offline=true;render();
</script></html>"""
page = page.replace('<link rel="manifest" href="app.webmanifest">','')
page = page.replace('<footer>', '<footer><a style="color:#c4ff64" href="privacy.html">Gizlilik / Privacy</a></footer><footer>')
page = page.replace("Kullanım ve ana ekrana ekleme|How to use and install","Kullanım|How to use")
import re
page = re.sub(r"<p>iPhone:.*?</p>","",page)
page = page.replace("Tarayıcıdan mikrofon izni ver","Ayarlar’dan mikrofon izni ver")
(assets/"index.html").write_text(page,encoding="utf-8")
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
        versionCode 16
        versionName '4.5.1'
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
<application android:theme="@android:style/Theme.Material.NoActionBar" android:icon="@drawable/app_icon" android:label="Altı Tel" android:allowBackup="false" android:usesCleartextTraffic="false">
<activity android:name=".MainActivity" android:exported="true">
<intent-filter>
<action android:name="android.intent.action.MAIN"/>
<category android:name="android.intent.category.LAUNCHER"/>
</intent-filter>
</activity>
</application>
</manifest>""",encoding="utf-8")
