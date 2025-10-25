import React from 'react';
import { useSelector } from 'react-redux';
import { DietStack } from './DietStack';
import {
  TransitionPresets,
  createStackNavigator,
} from '@react-navigation/stack';
import { CardioStack } from './CardioStack';
import { HomeStack } from './HomeStack';
import { IntervalTimerStack } from './IntervalTimerStack';
import { MesocycleStack } from './MesocycleStack';
import { ProfileStack } from './ProfileStack';
import { ProgressPicsStack } from './ProgressPicsStack';
import { TrainingStack } from './TrainingStack';
import { WorkoutStack } from './WorkoutStack';
import { FoodStack } from './FoodStack';
import { WeeklyCheckinStack } from './WeeklyCheckinStack';
import { ClientsStack } from './ClientsStack';
import { SubscriptionGuard } from '../SubscriptionGuard';

const Stack = createStackNavigator();
export type HomeStackParamList = {
  HomeScreen: undefined;
  CardioScreen: undefined;
  IntervalTScreen: undefined;
  WeeklyChScreen: { _for?: string; onConfirm?: (imageUri: string) => void };
  ProfileScreen: undefined;
  CameraScreen: undefined;
  WorkoutHistoryScreen: undefined;
  ProgressPicScreen: undefined;
  ProgressPicCompareScreen: { comps: any };
  PreviewWorkoutScreen: { previewWorkout: any; fromHome: boolean };
  StartedWorkoutScreen: undefined;
  SetsAndRepsScreen: { exercise: any };
  WorkoutHistoryDetailScreen: { userMesocycleDayId: string };
  DietScreen: undefined;
  FoodScreen: { selectedMeal: any };
  ClientsStack: undefined;
};

export const MainStack = () => {
  const userSetting = useSelector((state: any) => state?.user?.value);
  const userMesocycle = useSelector((state: any) => state.userMesocycle.value);
  return (
    <SubscriptionGuard>
      <Stack.Navigator
        initialRouteName={
          userSetting.sex == null || userSetting.heightTall == null
            ? 'DietStack'
            : !userMesocycle
            ? 'MesocycleStack'
            : 'HomeStack'
        }
        screenOptions={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      >
        <Stack.Screen component={DietStack} name="DietStack" />
        <Stack.Screen component={HomeStack} name="HomeStack" />
        <Stack.Screen component={CardioStack} name="CardioStack" />
        <Stack.Screen
          component={IntervalTimerStack}
          name="IntervalTimerStack"
        />
        <Stack.Screen component={MesocycleStack} name="MesocycleStack" />
        <Stack.Screen component={ProfileStack} name="ProfileStack" />
        <Stack.Screen component={ProgressPicsStack} name="ProgressPicsStack" />
        <Stack.Screen component={TrainingStack} name="TrainingStack" />
        <Stack.Screen component={WorkoutStack} name="WorkoutStack" />
        <Stack.Screen component={FoodStack} name="FoodStack" />
        <Stack.Screen
          component={WeeklyCheckinStack}
          name="WeeklyCheckinStack"
        />
        <Stack.Screen component={ClientsStack} name="ClientsStack" />
      </Stack.Navigator>
    </SubscriptionGuard>
  );
};
