import * as React from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { navigationRef } from './Methods';
import { CustomLoading } from '~/components';
import AuthStack from './Stack/AuthStack';
import { MainStack } from './Stack/MainStack';
import * as Sentry from '@sentry/react-native';
import Config from 'react-native-config';
import { useSelector } from 'react-redux';
import {
  TransitionPresets,
  createStackNavigator,
} from '@react-navigation/stack';
import { InternetConnectionProvider } from './InternetConnectionProvider';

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
      <NavigationContainer
        theme={MyTheme}
        fallback={<CustomLoading />}
        ref={navigationRef}
      >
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
    </InternetConnectionProvider>
  );
}
export default Sentry.wrap(AppNavigator);
