import * as React from 'react';
import {NavigationContainer, DefaultTheme} from '@react-navigation/native';
import {navigationRef} from './Methods';
import {CustomLoading} from '~/components';
import AuthStack from './Stack/AuthStack';
import {MainStack} from './Stack/MainStack';
import * as Sentry from '@sentry/react-native';
import Config from 'react-native-config';
import {useSelector} from 'react-redux';
import {TransitionPresets, createStackNavigator} from '@react-navigation/stack';
import {InternetConnectionProvider} from './InternetConnectionProvider';

const Stack = createStackNavigator();
export type MainStackParamList = {
  AuthStack: undefined;
  HomeStack: undefined;
};

function AppNavigator() {
  const user = useSelector(state => state.user.value);
  const eventId = Sentry.lastEventId();
  const userFeedback = {
    event_id: eventId,
    name: user ? user.fullName : 'user not login',
    email: user ? user.email : 'user not login',
    comments: 'error in sentry',
  };
  Sentry.init({
    dsn: Config.SENTRY_DSN,
    tracesSampleRate: 1.0, // 100% of transactions are captured
    enableAutoSessionTracking: true,
    sessionTrackingIntervalMillis: 10000,
    debug: true,
    beforeSend: event => {
      const feedback = {
        ...userFeedback,
        event_id: event.event_id,
      };
      Sentry.captureUserFeedback(feedback);
      return event;
    },
    _experiments: {
      replaysSessionSampleRate: 6.0,
      replaysOnErrorSampleRate: 6.0,
      profilesSampleRate: 6.0,
    },
    integrations: [
      Sentry.mobileReplayIntegration({
        maskAllText: false,
        maskAllImages: false,
        maskAllVectors: false,
      }),
    ],
  });
  const MyTheme = {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      background: 'transparent',
    },
  };

  return (
    <InternetConnectionProvider>
      <NavigationContainer
        theme={MyTheme}
        fallback={<CustomLoading />}
        ref={navigationRef}>
        <Stack.Navigator
          initialRouteName={'AuthStack'}
          screenOptions={{
            headerShown: false,
            ...TransitionPresets.SlideFromRightIOS,
          }}>
          <Stack.Screen component={AuthStack} name="AuthStack" />
          <Stack.Screen component={MainStack} name="MainStack" />
        </Stack.Navigator>
      </NavigationContainer>
    </InternetConnectionProvider>
  );
}
export default Sentry.wrap(AppNavigator);
