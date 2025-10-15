import * as Sentry from '@sentry/react-native';
import Config from 'react-native-config';

export const initSentry = () => {
  Sentry.init({
    dsn: Config.SENTRY_DSN,
    tracesSampleRate: 1.0,
    enableAutoSessionTracking: true,
    sessionTrackingIntervalMillis: 10000,
    debug: __DEV__, // فقط در development
    _experiments: {
      replaysSessionSampleRate: 0.1, // ✅ 10% (نه 600%!)
      replaysOnErrorSampleRate: 1.0, // ✅ 100%
      profilesSampleRate: 0.1, // ✅ 10%
    },
    integrations: [
      Sentry.mobileReplayIntegration({
        maskAllText: false,
        maskAllImages: false,
        maskAllVectors: false,
      }),
    ],
  });
};
