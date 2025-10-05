import {userCardioHistoryModel} from '~/store/userCardioHistoryLogs/userCardioHistoryLogsSlice';
import {userMesocycleExercisesModel} from './../store/userMesocycleExercises/userMesocycleExercisesSlice';
import {userMesocycleDayModel} from '~/store/userMesocycleDays/userMesocycleDaysSlice';
import {userMesocycleModel} from '~/store/userMesocycle/userMesocycleSlice';

export interface WorkoutHistoryItems {
  userMesocycleId: string;
  userMesocycleName: string;
  workout: ItemsWeek[];
  date: string;
  cardios: Cardio[];
  endDateMeso: string;
  minHeight?: number;
  maxHeight?: number;
}
export interface ItemsWeek {
  week: string;
  userMesocycleDay: ItemsWorkout[];
  minHeightSize: number;
  maxHeightSize: number;
}
export interface ItemsWorkout {
  userMesocycleDayId: string;
  userMesocycleDayName: string;
  workouts: Workout[];
  date: string;
  userMesocycleId: string;
  cardios: userCardioHistoryModel[];
}
export interface Workout extends userMesocycleExercisesModel {
  sets: number;
}
export interface CardioItems extends userCardioHistoryModel {
  equipmentId: number;
}
export interface Cardio {
  data: CardioItems[];
  date: string;
  heightSize: number;
}
export interface OptionsWorkoutProps {
  changeItems: (val: number[]) => void;
  selectItems: number[];
}
export interface OptionsWorkoutBottomProps {
  id: number;
  title: string;
  marginTop?: number;
  onPress: (id: number) => void;
  selectItems: number[];
}
export interface HistoryLogListProps {
  item: WorkoutHistoryItems;
  showDetails: (item: ItemsWorkout) => void;
}
export interface ViewWorkoutProps {
  item: WorkoutHistoryItems;
  showDetails: (item: ItemsWorkout) => void;
}
export interface ViewWorkoutInWeekProps {
  items: ItemsWorkout[];
  showDetails: (item: ItemsWorkout) => void;
}
export interface HistoryItemWorkoutProps {
  data: Workout;
}
export interface HeaderCardProps {
  name: string;
  name1?: string;
  time?: string;
}
export interface WorkoutHistoryDetailProps {
  userMesocycle: userMesocycleModel;
}
