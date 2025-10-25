// src/navigation/AppNavigator.tsx
import * as React from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { navigationRef } from './Methods';
import { CustomLoading } from '~/components';
import AuthStack from './Stack/AuthStack';
import { MainStack } from './Stack/MainStack';
import * as Sentry from '@sentry/react-native';
import {
  TransitionPresets,
  createStackNavigator,
} from '@react-navigation/stack';
import { InternetConnectionProvider } from './InternetConnectionProvider';
import { StripeProvider } from '@stripe/stripe-react-native';
import { STRIPE_CONFIG } from '../services/stripe/stripe.config';
import { SubscriptionGuard } from './SubscriptionGuard'; // 👈 اضافه شد

const Stack = createStackNavigator();
export type MainStackParamList = {
  AuthStack: undefined;
  HomeStack: undefined;
};

function AppNavigator() {
  const MyTheme = {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      background: 'transparent',
    },
  };

  return (
    <InternetConnectionProvider>
      <StripeProvider publishableKey={STRIPE_CONFIG.publishableKey}>
        <NavigationContainer
          theme={MyTheme}
          fallback={<CustomLoading />}
          ref={navigationRef}
        >
          {/* 👇 Wrap کردن با SubscriptionGuard */}

          <Stack.Navigator
            initialRouteName={'AuthStack'}
            screenOptions={{
              headerShown: false,
              ...TransitionPresets.SlideFromRightIOS,
            }}
          >
            <Stack.Screen component={AuthStack} name="AuthStack" />
            <Stack.Screen component={MainStack} name="MainStack" />
          </Stack.Navigator>
        </NavigationContainer>
      </StripeProvider>
    </InternetConnectionProvider>
  );
}
export default Sentry.wrap(AppNavigator);
