import React from 'react';
import {AdjustDietPlan, Summary, WeeklyChScreen} from '~/screens';
import {TransitionPresets, createStackNavigator} from '@react-navigation/stack';
import {createDrawerNavigator} from '@react-navigation/drawer';
import {scale} from '~/utils/styles';
import SideMenu from '../SideMenu';

const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();

export const screens = [
  {
    name: 'WeeklyChScreen',
    nameStack: 'WeeklyChRoot',
    component: WeeklyChScreen,
  },
  {
    name: 'AdjustDietPlanScreen',
    nameStack: 'AdjustDietPlanRoot',
    component: AdjustDietPlan,
  },
  {
    name: 'SummaryScreen',
    nameStack: 'SummaryRoot',
    component: Summary,
  },
];
function Root({navigation, route}) {
  return (
    <Drawer.Navigator
      backBehavior="history"
      drawerContent={props => <SideMenu {...props} />}
      screenOptions={{
        headerShown: false,
        drawerPosition: 'right',
        drawerStyle: {width: scale(200)},
        overlayColor: 'transparent',
        drawerStatusBarAnimation: 'slide',
      }}>
      <Drawer.Screen
        name={`${route.name.split('Root')[0]}Screen`}
        component={
          route.name.split('Root')[0] == 'WeeklyCh'
            ? WeeklyChScreen
            : route.name.split('Root')[0] == 'AdjustDietPlan'
            ? AdjustDietPlan
            : Summary
        }
        options={{
          headerShown: false,
        }}
      />
    </Drawer.Navigator>
  );
}

export const WeeklyCheckinStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        ...TransitionPresets.SlideFromRightIOS,
      }}>
      {screens.map(screen => (
        <Stack.Screen
          key={screen.name}
          name={screen.nameStack}
          component={Root}
          options={({route, navigation}) => ({
            headerTransparent: true,
            headerShown: false,
          })}
        />
      ))}
    </Stack.Navigator>
  );
};
