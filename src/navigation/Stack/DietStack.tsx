import React from 'react';
import {
  OnBoardingScreenStep1,
  OnBoardingScreenStep2,
  OnBoardingScreenStep3,
  OnBoardingScreenStep4,
  OnBoardingScreenStep5,
  OnBoardingScreenStep6,
  OnBoardingScreenStep7,
  OnBoardingScreenStep8,
  OnBoardingScreenStep9,
  OnBoardingScreenStep10,
  PreviewDiet,
  InfoUser,
} from '~/screens';
import {TransitionPresets, createStackNavigator} from '@react-navigation/stack';

const Stack = createStackNavigator();

export const screens = [
  {
    name: 'OnBoardingScreenStep1',
    nameStack: 'OnBoardingScreenStep1Root',
    component: OnBoardingScreenStep1,
  },
  {
    name: 'OnBoardingScreenStep2',
    nameStack: 'OnBoardingScreenStep2Root',
    component: OnBoardingScreenStep2,
  },
  {
    name: 'OnBoardingScreenStep3',
    nameStack: 'OnBoardingScreenStep3Root',
    component: OnBoardingScreenStep3,
  },
  {
    name: 'OnBoardingScreenStep4',
    nameStack: 'OnBoardingScreenStep4Root',
    component: OnBoardingScreenStep4,
  },
  {
    name: 'OnBoardingScreenStep5',
    nameStack: 'OnBoardingScreenStep5Root',
    component: OnBoardingScreenStep5,
  },
  {
    name: 'OnBoardingScreenStep6',
    nameStack: 'OnBoardingScreenStep6Root',
    component: OnBoardingScreenStep6,
  },
  {
    name: 'OnBoardingScreenStep7',
    nameStack: 'OnBoardingScreenStep7Root',
    component: OnBoardingScreenStep7,
  },
  {
    name: 'OnBoardingScreenStep8',
    nameStack: 'OnBoardingScreenStep8Root',
    component: OnBoardingScreenStep8,
  },
  {
    name: 'OnBoardingScreenStep9',
    nameStack: 'OnBoardingScreenStep9Root',
    component: OnBoardingScreenStep9,
  },
  {
    name: 'OnBoardingScreenStep10',
    nameStack: 'OnBoardingScreenStep10Root',
    component: OnBoardingScreenStep10,
  },
  {
    name: 'PreviewDiet',
    nameStack: 'PreviewDietRoot',
    component: PreviewDiet,
  },
  {
    name: 'InfoUser',
    nameStack: 'InfoUserRoot',
    component: InfoUser,
  },
];

export const DietStack = () => {
  // const userMesocycle = useSelector((state: any) => state.userMesocycle.value);
  // const userSetting = useSelector((state: any) => state?.user?.value);
  return (
    <Stack.Navigator
      initialRouteName="InfoUser"
      screenOptions={{
        headerShown: false,
        ...TransitionPresets.SlideFromRightIOS,
      }}>
      {screens.map(screen => (
        <Stack.Screen
          key={screen.name}
          name={screen.name}
          component={screen.component}
          options={({route, navigation}) => ({
            headerTransparent: true,
            headerShown: false,
          })}
        />
      ))}
    </Stack.Navigator>
  );
};
