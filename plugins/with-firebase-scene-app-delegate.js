/**
 * Expo config plugin: add `FirebaseApp.configure()` to the Expo SDK 58 AppDelegate.swift.
 *
 * Why this exists: with scene-based AppDelegates (Expo SDK 58) `@react-native-firebase/app` 23.x
 * cannot find its insertion point ("Unable to determine correct Firebase insertion point in
 * AppDelegate.swift. Skipping Firebase addition."), so the call is never added and the app dies
 * at launch with "No Firebase App '[DEFAULT]' has been created". React Native Firebase fixed
 * this in 27.0.0 (a four-major jump to SPM-only iOS), so until the app moves there this plugin
 * does the insertion. It is idempotent: if the call is already present it does nothing, so it
 * can be deleted when `@react-native-firebase/app` is upgraded.
 */
const { IOSConfig, withDangerousMod } = require("@expo/config-plugins");
const fs = require("node:fs");

const CALL = "FirebaseApp.configure()";
const IMPORT = "import FirebaseCore";
// The line that starts the app in the SDK 58 template: the call goes right above it.
const ANCHOR = /^([ \t]*)return\s+super\.application\(\s*application\s*,\s*didFinishLaunchingWithOptions:\s*launchOptions\s*\)/m;

function addFirebaseToAppDelegate(contents) {
  if (contents.includes(CALL)) {
    return contents;
  }
  const anchor = ANCHOR.exec(contents);
  if (!anchor) {
    throw new Error(
      "with-firebase-scene-app-delegate: could not find `return super.application(..., didFinishLaunchingWithOptions:)` in AppDelegate.swift. Update plugins/with-firebase-scene-app-delegate.js for this Expo SDK.",
    );
  }
  const withCall = `${contents.slice(0, anchor.index)}${anchor[1]}${CALL}\n${contents.slice(anchor.index)}`;
  if (new RegExp(`^[ \\t]*${IMPORT}[ \\t]*$`, "m").test(withCall)) {
    return withCall;
  }
  // Put the import after `import Expo` (or `internal import Expo`), else above the first import.
  const expoImport = /^[ \t]*(?:internal\s+)?import\s+Expo[ \t]*$/m.exec(withCall);
  if (expoImport) {
    const end = expoImport.index + expoImport[0].length;
    return `${withCall.slice(0, end)}\n${IMPORT}${withCall.slice(end)}`;
  }
  return `${IMPORT}\n${withCall}`;
}

const withFirebaseSceneAppDelegate = (config) =>
  withDangerousMod(config, [
    "ios",
    async (cfg) => {
      const file = IOSConfig.Paths.getAppDelegate(cfg.modRequest.projectRoot);
      if (file.language !== "swift") {
        return cfg;
      }
      fs.writeFileSync(file.path, addFirebaseToAppDelegate(file.contents));
      return cfg;
    },
  ]);

module.exports = withFirebaseSceneAppDelegate;
module.exports.addFirebaseToAppDelegate = addFirebaseToAppDelegate;
