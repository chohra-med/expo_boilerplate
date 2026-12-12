const { addFirebaseToAppDelegate } = require("../with-firebase-scene-app-delegate");

// The AppDelegate.swift that Expo SDK 58 prebuild generates (scene-based life cycle).
const SDK58_APP_DELEGATE = `internal import Expo
import React
import ReactAppDependencyProvider

@main
class AppDelegate: ExpoAppDelegate, ExpoReactNativeFactoryProvider {
  public override func application(
    _ application: UIApplication,
    didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]? = nil
  ) -> Bool {
    let delegate = ReactNativeDelegate()
    let factory = ExpoReactNativeFactory(delegate: delegate)
    delegate.dependencyProvider = RCTAppDependencyProvider()

    return super.application(application, didFinishLaunchingWithOptions: launchOptions)
  }
}
`;

describe("addFirebaseToAppDelegate", () => {
  it("adds the import and the call above the super.application return", () => {
    const out = addFirebaseToAppDelegate(SDK58_APP_DELEGATE);
    expect(out).toContain("internal import Expo\nimport FirebaseCore\nimport React");
    expect(out.indexOf("FirebaseApp.configure()")).toBeGreaterThan(out.indexOf("-> Bool {"));
    expect(out.indexOf("FirebaseApp.configure()")).toBeLessThan(out.indexOf("return super.application"));
  });

  it("is idempotent", () => {
    const once = addFirebaseToAppDelegate(SDK58_APP_DELEGATE);
    expect(addFirebaseToAppDelegate(once)).toBe(once);
  });

  it("does nothing when the call is already there", () => {
    const already = SDK58_APP_DELEGATE.replace("let delegate", "FirebaseApp.configure()\n    let delegate");
    expect(addFirebaseToAppDelegate(already)).toBe(already);
  });

  it("fails loudly when the template changes and the anchor is gone", () => {
    expect(() => addFirebaseToAppDelegate("class AppDelegate {}")).toThrow(/could not find/);
  });
});
