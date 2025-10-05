import React from 'react';
import {
  HomeScreen,
  MesocycleScreen,
  CreateMesocycleDaysScreen,
  PlanMesocycleScreen,
  ExerciseDetailsScreen,
  ExerciseScreen,
  CreateExerciseScreen,
} from '~/screens';
import { useSelector } from 'react-redux';
import {
  TransitionPresets,
  createStackNavigator,
} from '@react-navigation/stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import SideMenu from '../SideMenu';
import { scale } from '~/utils/styles';

const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();

export const screens = [
  {
    name: 'MesocycleScreen',
    nameStack: 'MesocycleRoot',
    component: MesocycleScreen,
  },
  {
    name: 'PlanMesocycleScreen',
    nameStack: 'PlanMesocycleRoot',
    component: PlanMesocycleScreen,
  },

  {
    name: 'CreateMesocycleDaysScreen',
    nameStack: 'CreateMesocycleDaysRoot',
    component: CreateMesocycleDaysScreen,
  },
  {
    name: 'ExerciseDetailsScreen',
    nameStack: 'ExerciseDetailsRoot',
    component: ExerciseDetailsScreen,
  },
  {
    name: 'ExerciseScreen',
    nameStack: 'ExerciseRoot',
    component: ExerciseScreen,
  },
  {
    name: 'CreateExerciseScreen',
    nameStack: 'CreateExerciseRoot',
    component: CreateExerciseScreen,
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
          route.name.split('Root')[0] == 'Exercise'
            ? ExerciseScreen
            : route.name.split('Root')[0] == 'CreateExercise'
            ? CreateExerciseScreen
            : route.name.split('Root')[0] == 'ExerciseDetails'
            ? ExerciseDetailsScreen
            : route.name.split('Root')[0] == 'CreateMesocycleDays'
            ? CreateMesocycleDaysScreen
            : route.name.split('Root')[0] == 'PlanMesocycle'
            ? PlanMesocycleScreen
            : route.name.split('Root')[0] == 'Mesocycle'
            ? MesocycleScreen
            : HomeScreen
        }
        options={{
          headerShown: false,
        }}
      />
    </Drawer.Navigator>
  );
}
export const MesocycleStack = () => {
  const userMesocycle = useSelector((state: any) => state.userMesocycle.value);

  return (
    <Stack.Navigator
      initialRouteName={
        !userMesocycle || userMesocycle?.isDelete === 0
          ? 'MesocycleRoot'
          : 'PlanMesocycleRoot'
      }
      screenOptions={{
        headerShown: false,
        ...TransitionPresets.SlideFromRightIOS,
      }}
    >
      {screens.map(screen => (
        <Stack.Screen
          key={screen.name}
          name={screen.nameStack}
          component={userMesocycle ? Root : screen.component}
          options={({ route, navigation }) => ({
            headerTransparent: true,
            headerShown: false,
          })}
        />
      ))}
    </Stack.Navigator>
  );
};
