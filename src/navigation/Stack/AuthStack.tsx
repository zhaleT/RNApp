import React from 'react';
import {
  ConfirmPassScreen,
  ForgotPassScreen,
  SignUpEmailScreen,
  FetchDataScreen,
  LoginScreen,
} from '~/screens';
import { useSelector } from 'react-redux';
import {
  createStackNavigator,
  TransitionPresets,
} from '@react-navigation/stack';

const Stack = createStackNavigator();

export type AuthStackParamList = {
  LoginScreen: { step?: number };
  ForgotPassScreen: undefined;
  LoggedScreen: undefined;
  ConfirmPassScreen: undefined;
  SignUpEmailScreen: undefined;
  FetchDataScreen: { changeUser?: boolean };
};
export default function AuthStack() {
  const { userId } = useSelector((state: any) => state.user.value);
  const initialRoute =
    userId && userId != '' ? 'FetchDataScreen' : 'LoginScreen';

  const screens = [
    {
      name: initialRoute,
      component:
        initialRoute === 'FetchDataScreen' ? FetchDataScreen : LoginScreen,
      key: `initial-${Date.now()}`,
    },
    {
      name: 'ForgotPassScreen',
      component: ForgotPassScreen,
      key: 'ForgotPassScreen',
    },
    {
      name: 'ConfirmPassScreen',
      component: ConfirmPassScreen,
      key: 'ConfirmPassScreen',
    },
    {
      name: 'SignUpEmailScreen',
      component: SignUpEmailScreen,
      key: 'SignUpEmailScreen',
    },
  ];
  return (
    <Stack.Navigator
      initialRouteName={initialRoute}
      screenOptions={{
        headerShown: false,
        ...TransitionPresets.SlideFromRightIOS,
      }}
    >
      {screens.map(screen => (
        <Stack.Screen
          key={screen.key}
          name={screen.name}
          component={screen.component}
        />
      ))}
    </Stack.Navigator>
  );
}
