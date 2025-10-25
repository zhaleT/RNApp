import React from 'react';
import {
  HomeScreen,
  PlanSelectionScreen,
  SubscriptionManagementScreen,
} from '~/screens';
import {
  createStackNavigator,
  TransitionPresets,
} from '@react-navigation/stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import SideMenu from '../SideMenu';
import { scale } from '~/utils/styles';

const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();

export const screens = [
  {
    name: 'HomeScreen',
    nameStack: 'HomeRoot',
    component: HomeScreen,
    useHeader: false,
  },
  {
    name: 'PlanSelectionScreen',
    nameStack: 'PlanSelectionRoot',
    component: PlanSelectionScreen,
    useHeader: false,
  },
  {
    name: 'SubscriptionManagementScreen',
    nameStack: 'SubscriptionManagementRoot',
    component: SubscriptionManagementScreen,
    useHeader: false,
  },
];
function Root({ navigation, route }) {
  return (
    <Drawer.Navigator
      backBehavior="history"
      drawerContent={props => <SideMenu {...props} />}
      screenOptions={{
        headerShown: false,
        drawerPosition: 'right',
        drawerStyle: { width: scale(200) },
        overlayColor: 'transparent',
        drawerStatusBarAnimation: 'slide',
      }}
    >
      <Drawer.Screen
        name={`${route.name.split('Root')[0]}Screen`}
        component={
          route.name.split('Root')[0] == 'Home'
            ? HomeScreen
            : route.name.split('Root')[0] == 'PlanSelection'
            ? PlanSelectionScreen
            : route.name.split('Root')[0] == 'SubscriptionManagement'
            ? SubscriptionManagementScreen
            : HomeScreen
        }
        options={{
          headerShown: false,
        }}
      />
    </Drawer.Navigator>
  );
}

export const HomeStack = () => {
  return (
    <Stack.Navigator
      initialRouteName={'HomeRoot'}
      screenOptions={{
        headerShown: false,
        ...TransitionPresets.SlideFromRightIOS,
      }}
    >
      {screens.map(screen => (
        <Stack.Screen
          key={screen.name}
          name={screen.nameStack}
          component={Root}
          options={({ route, navigation }) => ({
            headerTransparent: true,
            headerShown: false,
            gestureEnabled: false,
          })}
        />
      ))}
    </Stack.Navigator>
  );
};
