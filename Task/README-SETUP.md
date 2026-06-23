# Task App (Expo)

React Native task app built with Expo Router.

For a full breakdown of implemented app behavior and features, see [README_FUNCTIONALITY.md](README_FUNCTIONALITY.md).

## Prerequisites

1. Node.js 20+ and npm.
2. Operating system:
   - macOS
   - Windows 10/11
   - Linux (Ubuntu/Fedora/Arch or similar)
3. For Android emulator support on any OS:
   - Android Studio
   - Android SDK Platform-Tools (`adb`)
   - Android Emulator
   - Android SDK Command-line Tools
   - Java runtime (required by `sdkmanager`)
4. Platform-specific extras:
   - macOS: Xcode Command Line Tools (`xcode-select --install`)
   - Windows: virtualization enabled (Hyper-V or equivalent)
   - Linux: KVM virtualization enabled (`/dev/kvm` available)

## Install

```bash
npm install
```

## Run On Web

```bash
npm run web
```

Then open:

- `http://localhost:8081`

If port `8081` is busy, Expo will offer a different port (for example `8082`).

## Run On Android Emulator

### 1) Install Android tooling (one-time)

Install Android Studio and SDK tools for your OS:

macOS:

```bash
brew install --cask android-studio
brew install --cask android-platform-tools android-commandlinetools temurin
```

Windows (PowerShell with winget):

```powershell
winget install -e --id Google.AndroidStudio
winget install -e --id Google.PlatformTools
winget install -e --id EclipseAdoptium.Temurin.21.JDK
```

Linux (Ubuntu/Debian example):

```bash
sudo apt update
sudo apt install -y openjdk-21-jre adb qemu-kvm
```

On Windows and Linux, install the Android SDK Command-line Tools and Emulator from Android Studio SDK Manager.

### 2) Configure Android SDK environment (one-time)

Set Android SDK environment variables for your OS.

macOS (`~/.zshrc`):

```bash
export ANDROID_HOME="$HOME/Library/Android/sdk"
export ANDROID_SDK_ROOT="$ANDROID_HOME"
export PATH="$PATH:$ANDROID_HOME/platform-tools:$ANDROID_HOME/emulator"
```

Linux (`~/.bashrc` or `~/.zshrc`):

```bash
export ANDROID_HOME="$HOME/Android/Sdk"
export ANDROID_SDK_ROOT="$ANDROID_HOME"
export PATH="$PATH:$ANDROID_HOME/platform-tools:$ANDROID_HOME/emulator"
```

Windows (PowerShell):

```powershell
setx ANDROID_HOME "$env:LOCALAPPDATA\Android\Sdk"
setx ANDROID_SDK_ROOT "$env:LOCALAPPDATA\Android\Sdk"
setx PATH "$env:PATH;$env:LOCALAPPDATA\Android\Sdk\platform-tools;$env:LOCALAPPDATA\Android\Sdk\emulator"
```

Reload your shell/terminal, then verify:

```bash
adb version
emulator -version
```

### 3) Install SDK packages and create an AVD (one-time)

```bash
yes | sdkmanager --sdk_root="$ANDROID_SDK_ROOT" \
  "cmdline-tools;latest" \
  "platform-tools" \
  "platforms;android-35" \
  "system-images;android-35;google_apis;arm64-v8a" \
  "emulator"

echo no | avdmanager create avd \
  -n Pixel_8_API_35 \
  -k "system-images;android-35;google_apis;arm64-v8a" \
  --device "pixel_8" \
  --force
```

### 4) Start emulator

```bash
emulator -avd Pixel_8_API_35 -netdelay none -netspeed full
```

In another terminal, confirm device is online:

```bash
adb devices
```

You should see `emulator-5554 device` (or similar).

### 5) Run the app on Android

```bash
npm run android
```

## Troubleshooting

1. `Error: spawn adb ENOENT`
   - `adb` is not in PATH. Re-check `~/.zshrc` and run `source ~/.zshrc`.

2. Keyboard does not type in emulator
   - Ensure AVD config has hardware keyboard enabled:
   - `~/.android/avd/Pixel_8_API_35.avd/config.ini` should include `hw.keyboard=yes`.

3. Buttons feel inconsistent or app opens on wrong port
   - Stop duplicate Expo sessions and start one clean session:
   - `pkill -f "expo start"`
   - `npm run android`

## Useful Scripts

- `npm run start` - start Expo dev server
- `npm run web` - run web target
- `npm run android` - run Android target
- `npm run ios` - run iOS target
- `npm run lint` - run lint checks
