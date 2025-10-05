import React from 'react';
import {
  DietScreen,
  MoveMacroScreen,
  HistoryDietScreen,
  ComboScreen,
  AddFoodScreen,
  UPCBarCodeScreen,
  FoodScreen,
} from '~/screens';
import {TransitionPresets, createStackNavigator} from '@react-navigation/stack';
import {createDrawerNavigator} from '@react-navigation/drawer';
import SideMenu from '../SideMenu';
import {scale} from '~/utils/styles';

const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();

export const screens = [
  {
    name: 'DietScreen',
    nameStack: 'DietRoot',
    component: DietScreen,
  },
  {
    name: 'HistoryDietScreen',
    nameStack: 'HistoryDietRoot',
    component: HistoryDietScreen,
  },

  {
    name: 'AddFoodScreen',
    nameStack: 'AddFoodRoot',
    component: AddFoodScreen,
  },
  {
    name: 'FoodScreen',
    nameStack: 'FoodRoot',
    component: FoodScreen,
  },
  {
    name: 'UPCBarCodeScreen',
    nameStack: 'UPCBarCodeRoot',
    component: UPCBarCodeScreen,
  },

  {
    name: 'MoveMacroScreen',
    nameStack: 'MoveMacroRoot',
    component: MoveMacroScreen,
  },
  {
    name: 'ComboScreen',
    nameStack: 'ComboRoot',
    component: ComboScreen,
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
          route.name.split('Root')[0] == 'Combo'
            ? ComboScreen
            : route.name.split('Root')[0] == 'MoveMacro'
            ? MoveMacroScreen
            : route.name.split('Root')[0] == 'UPCBarCode'
            ? UPCBarCodeScreen
            : route.name.split('Root')[0] == 'AddFood'
            ? AddFoodScreen
            : route.name.split('Root')[0] == 'HistoryDiet'
            ? HistoryDietScreen
            : route.name.split('Root')[0] == 'Food'
            ? FoodScreen
            : DietScreen
        }
        options={{
          headerShown: false,
        }}
      />
    </Drawer.Navigator>
  );
}
export const FoodStack = () => {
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
