import {
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
  type NavigationContainerRef,
} from "@react-navigation/native";
import { useLifecycleEvents } from "@wireai/activation";
import { CoachmarkProvider } from "@wireai/activation/coachmarks";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import type React from "react";
import { useCallback, useEffect, useMemo, useRef } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { KeyboardProvider } from "react-native-keyboard-controller";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { useScreenTracking } from "#root/analytics";
import { IS_TESTING_COACHMARK } from "#root/config/coachmarks";
import { useAppInitializer } from "#root/entrypoints/hooks";
import { wireLifecycleConfig } from "#root/features/onboarding/services/wire-lifecycle";
import { wireOnboardingStorage } from "#root/features/onboarding/services/wire-onboarding-storage";
import { RootStackNavigator } from "#root/navigation/navigators/root-stack-navigator";
import type { RootStackParamList } from "#root/navigation/routes";
import { coachmarkStorage } from "#root/services/storage";
import { getWireFeaturesConfig } from "#root/services/wire";
import { persistor, store } from "#root/store/store";
import { ToastProvider } from "#root/ui/components/toast-provider";
import { WireProvider } from "#root/ui/providers/wire-provider";
import { ThemeProvider, useTheme } from "#root/ui/style/theme-provider";
import "#root/config/i18n";
import { AppErrorBoundary } from "#root/providers/app-error-boundary/app-error-boundary";

// Keep the splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();

const AppContent: React.FC = () => {
  const navigationRef = useRef<NavigationContainerRef<RootStackParamList>>(null);
  const routeNameRef = useRef<string | undefined>(undefined);

  // Boot core services (Firebase Analytics + Crashlytics + RevenueCat) and emit APP_OPEN.
  useAppInitializer();

  // Wire funnel denominator: fire app.first_open (once ever) + app.session_started
  // (per open) so the tenant's activation/retention rates have something to divide by.
  // No-op until a Wire key is configured. See services/wire-lifecycle.ts.
  useLifecycleEvents(wireLifecycleConfig);

  // Screen tracking: emits SCREEN_VIEW / SCREEN_EXIT through the analytics facade.
  const { onScreenChange } = useScreenTracking();

  // Brand color for the coachmark ring + tooltip.
  const { theme, resolvedColorScheme } = useTheme();

  // Navigation draws its own background between screens: give it the resolved theme so it
  // never flashes white in dark mode.
  const navigationTheme = useMemo(() => {
    const base = resolvedColorScheme === "dark" ? DarkTheme : DefaultTheme;
    return {
      ...base,
      colors: {
        ...base.colors,
        primary: theme.colors.primary,
        background: theme.colors.background,
        card: theme.colors.surface,
        text: theme.colors.text,
        border: theme.colors.border,
      },
    };
  }, [resolvedColorScheme, theme]);

  const [fontsLoaded] = useFonts({
    // "Inter-Regular": require("../../assets/fonts/Inter-Regular.ttf"),
    // "Inter-Medium": require("../../assets/fonts/Inter-Medium.ttf"),
    // "Inter-SemiBold": require("../../assets/fonts/Inter-SemiBold.ttf"),
    // "Inter-Bold": require("../../assets/fonts/Inter-Bold.ttf"),
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  const handleNavigationStateChange = useCallback(() => {
    const currentRouteName = navigationRef.current?.getCurrentRoute()?.name;
    if (currentRouteName && routeNameRef.current !== currentRouteName) {
      onScreenChange(currentRouteName);
      routeNameRef.current = currentRouteName;
    }
  }, [onScreenChange]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <KeyboardProvider>
        <SafeAreaProvider>
          {/*
            Guided-tour engine (@wireai/activation/coachmarks). Mounted ONCE here,
            around the NavigationContainer, so its overlay host is a root-level
            sibling of the whole app — that placement lets a coachmark ring + blur
            paint ABOVE the bottom tab bar (which react-navigation draws over
            screen content). It takes a SYNCHRONOUS storage adapter so "seen"
            gates resolve during render with no ring flash. See src/config/coachmarks.ts.
          */}
          <CoachmarkProvider
            storage={coachmarkStorage}
            accentColor={theme.colors.primary}
            isTestingCoachmark={IS_TESTING_COACHMARK}
          >
            <NavigationContainer
              ref={navigationRef}
              theme={navigationTheme}
              onStateChange={handleNavigationStateChange}
            >
              <RootStackNavigator />
              <StatusBar style={resolvedColorScheme === "dark" ? "light" : "dark"} />
            </NavigationContainer>
          </CoachmarkProvider>
        </SafeAreaProvider>
      </KeyboardProvider>
    </GestureHandlerRootView>
  );
};

// Wire AI kill switches + icon registry, resolved once. With no `EXPO_PUBLIC_WIREAI_*` env
// this is `undefined`, and `WireProvider` never fetches — every gated surface below (coachmarks,
// showcase, questionnaire) falls back to its all-on defaults, so a keyless clone is unchanged.
const wireFeaturesConfig = getWireFeaturesConfig(wireOnboardingStorage);

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <ThemeProvider>
          <ToastProvider>
            <AppErrorBoundary>
              {/*
                Wire AI feature flags (outermost, so the kill switches gate every surface below)
                + icon registry. Mounted once near the root. Inert without a Wire key.
              */}
              <WireProvider featuresConfig={wireFeaturesConfig}>
                <AppContent />
              </WireProvider>
            </AppErrorBoundary>
          </ToastProvider>
        </ThemeProvider>
      </PersistGate>
    </Provider>
  );
};

export default App;
