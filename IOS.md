# Altı Tel for iPhone

Native SwiftUI / AVFoundation app, iOS 17+. Independent of the web version. Audio analysis runs on device. No network or third-party libraries.

## Build

From the repository root on macOS with Xcode 26 or newer:

```sh
python3 make_ios.py
open AltiTel.xcodeproj
```

Select AltiTel and an iPhone simulator. For a physical iPhone, select your own signing team and an available bundle ID. The generated project is disposable. Edit the Swift sources and generator directly.

## Verify

Run `xcrun swiftc -O Pitch.swift PitchTests.swift -o /tmp/altitel-tests && /tmp/altitel-tests` to test synthetic tones and silence. The GitHub workflow also builds an unsigned iOS app. It never uploads to TestFlight or the App Store.

Before distribution, check microphone permission denial, quiet strings, low B, external audio routes, backgrounding, click timing and tuning accuracy against a reference tuner on a physical device.

