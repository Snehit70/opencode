---
name: android
description: Android ADB commands, Kotlin-first development, and debugging
---

# Android Development Rules

## ADB Power User Cheat Sheet

### Connection & Setup
- **Pairing**: `adb pair <ip>:<port>` (Android 11+)
- **Connect**: `adb connect <ip>:<port>`
- **Disconnect**: `adb disconnect <ip>:<port>` (or `adb disconnect` for all)
- **List Devices**: `adb devices -l`

### App Management
- **Install**: `adb install -r -g app/build/outputs/apk/debug/app-debug.apk`
    - `-r`: Reinstall (keep data)
    - `-g`: Grant all runtime permissions
- **Fallback Install (Restricted Env)**:
    - Push APK: `adb push app/build/outputs/apk/debug/app-debug.apk /sdcard/Download/`
    - Install manually via device File Manager.
- **Uninstall**: `adb uninstall <package_name>`
- **Clear Data**: `adb shell pm clear <package_name>`
- **Force Stop**: `adb shell am force-stop <package_name>`
- **Start Activity**: `adb shell am start -n <package_name>/.<ActivityName>`

### Debugging & Inspection
- **Logcat**:
    - Filter by tag: `adb logcat -s "TAG_NAME"`
    - Filter errors only: `adb logcat *:E`
    - Filter by PID: `adb logcat --pid=$(adb shell pidof -s <package_name>)`
    - Clear logs: `adb logcat -c`
- **Inspect Current View**: `adb shell dumpsys activity top` (Finds current Activity/Fragment)
- **Inspect Services**: `adb shell dumpsys activity services <package_name>`
- **Check Permissions**: `adb shell dumpsys package <package_name>`

### Visual Debugging
- **Screenshot**: `adb shell screencap -p /sdcard/s.png && adb pull /sdcard/s.png .`
- **Screen Record**: `adb shell screenrecord /sdcard/demo.mp4` (Pull with `adb pull`)

---

## Development Best Practices

### Defensive Coding
- **Sanitize External Data**: Never trust data from WebSockets, APIs, or IPC.
    - Always check for `null`, `0`, or invalid states.
    - **Example**: `if (state.duration <= 0) state.duration = DEFAULT_DURATION`
- **Fallback Logic**: UI should have its own fallbacks independent of the Service/Data layer.

### Theming & UI
- **Theme Selection**: Prefer `Theme.Material3` components over `Theme.MaterialComponents` to prevent inflation crashes (e.g., `InflateException`).
- **Inflation Crashes**: If `Binary XML file line #...: Binary XML file line #...: Error inflating class...` occurs, check:
    1.  The `Caused by` section at the bottom of the stack trace.
    2.  Missing theme attributes (e.g., `colorPrimary`).
    3.  Incompatible style parents.

### Kotlin-First
- **No Java**: Use idiomatic Kotlin.
- **Coroutines**: Prefer Coroutines/Flow over `AsyncTask` or `Thread`.
- **Extensions**: Use extension functions to clean up verbose Android APIs.
