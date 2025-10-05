import React from 'react';
import {
  PreviewWorkoutScreen,
  SetsAndRepsScreen,
  StartedWorkoutScreen,
} from '~/screens';
import {createStackNavigator, TransitionPresets} from '@react-navigation/stack';
import {createDrawerNavigator} from '@react-navigation/drawer';
import SideMenu from '../SideMenu';
import {scale} from '~/utils/styles';

const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();

export const screens = [
  {
    name: 'PreviewWorkoutScreen',
    nameStack: 'PreviewWorkoutRoot',
    component: PreviewWorkoutScreen,
  },
  {
    name: 'SetsAndRepsScreen',
    nameStack: 'SetsAndRepsRoot',
    component: SetsAndRepsScreen,
  },
  {
    name: 'StartedWorkoutScreen',
    nameStack: 'StartedWorkoutRoot',
    component: StartedWorkoutScreen,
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
          route.name.split('Root')[0] == 'SetsAndReps'
            ? SetsAndRepsScreen
            : route.name.split('Root')[0] == 'PreviewWorkout'
            ? PreviewWorkoutScreen
            : StartedWorkoutScreen
        }
        options={{
          headerShown: false,
        }}
      />
    </Drawer.Navigator>
  );
}

export const WorkoutStack = () => {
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
