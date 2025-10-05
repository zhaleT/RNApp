import {userMesocycleModel} from '~/store/userMesocycle/userMesocycleSlice';
import {userMesocycleDayModel} from '~/store/userMesocycleDays/userMesocycleDaysSlice';
import {userMesocycleExercisesModel} from '~/store/userMesocycleExercises/userMesocycleExercisesSlice';

export interface WorkoutScreenProps {
  route: {
    params: {
      item: userMesocycleDayModel;
    };
  };
}
export interface OptionProps {
  show: boolean;
  type: string;
  item?: any;
  dropIndex?: number | null;
  dragIndex?: number | null;
}
export interface Exercise {
  id: string;
  equipmentId: number;
  description: string;
  name: string;
  exerciseName: string;
  group: string;
  bodyweight: number | null;
}
export interface ItemStartWorkout {
  name: string;
  group: string;
  equipmentId: number;
  exerciseId: string;
  userMesocycleDayId: string;
  id: string;
  description: string;
  date: string;
  jointPain: string;
  pumpRating: string;
  workload: string;
  soreness: string;
  startTime: string | null | undefined;
  endTime: string | null | undefined;
  week: number;
  index: number;
  userMesocycleId: string;
  frist: boolean;
  last: boolean;
  count: number;
  indexGroup: number;
  idSoreness: string;
  isGenerateSets: boolean;
  comment?: string; // Optional field for comments
  bodyWeight?: number | null; // Optional field for body weight
}
export interface ListExerciseProps {
  data: ItemStartWorkout[];
  activeExercise: ItemStartWorkout | undefined;
  move: (type: string, item: ItemStartWorkout) => void;
  setBlur: (value: boolean) => void;
  showMenu: boolean;
  rootSetAndRepsScreen: (exercise: ItemStartWorkout) => void;
  missingFeedback: userMesocycleExercisesModel[];
  exerciseIdMove: string | null;
  draggingIndex: number | null;
  handleDragDrop: (dragIndex: number, dropIndex: number) => void;
  handleDragStart: (index: number) => void;
  setExerciseIdMove?: (value: string | null) => void;
  setDropZoneIndex: (index: number | null) => void;
  dropZoneIndex: number | null;
}
export interface ExerciseProps {
  exercise: Exercise;
  move: (txt: string) => void;
  onPress: () => void;
  isActive: boolean;
  showSet: boolean;
  showGroup: boolean;
  showIconDetail: boolean;
  showMenu: boolean;
  showDateit?: (item: Exercise) => void;
  first?: boolean;
  last?: boolean;
}

export interface StartedWorkoutCardProps {
  iconSource?: {
    uri: string;
  };
  isActive: boolean;
  onPress: () => void;
  children: React.ReactNode;
  isMissingFeedback?: boolean;
}
export interface DayItemProps {
  day: userMesocycleDayModel;
  isActive: boolean;
  isSelected: boolean;
  totalWeeks: number;
  onPress: () => void;
}
export interface WeekItemProps {
  week: number;
  totalWeeks: number;
  rir: string;
  days: userMesocycleDayModel[];
  userMesocycleDayCurrent: userMesocycleDayModel;
  changeUserMesocycleDay: (day: userMesocycleDayModel) => void;
  isHistory: boolean;
  userMesocycleExercises: userMesocycleExercisesModel[];
}
export interface HeaderCalenderProps {
  userMesocycleName: string;
}
export interface WeekControlsProps {
  onPlusWeek: () => void;
  onMinusWeek: () => void;
  showControls: boolean;
  disabledMinus: boolean;
  disabledPlus: boolean;
}

export interface RemoveWeekModalProps {
  onCancel: () => void;
  onConfirm: () => void;
}
export interface ModalCalenderMesocycleProps {
  show: boolean;
  close: () => void;
  userMesocycle: userMesocycleModel;
  userMesocycleDayCurrent: userMesocycleDayModel;
  changeUserMesocycleDay: (day: userMesocycleDayModel) => void;
  isHistory: boolean;
  userMesocycleDays?: userMesocycleDayModel[];
  userMesocycleExercises?: userMesocycleExercisesModel[];
  plusWeek?: () => void;
  minusWeek?: () => void;
}
export const arePropsCalenderEqual = {
  dayItem: (prevProps: DayItemProps, nextProps: DayItemProps) => {
    return (
      prevProps.day.id === nextProps.day.id &&
      prevProps.isActive === nextProps.isActive &&
      prevProps.isSelected === nextProps.isSelected &&
      prevProps.totalWeeks === nextProps.totalWeeks
    );
  },
  weekItem: (prevProps: WeekItemProps, nextProps: WeekItemProps) => {
    return (
      prevProps.week === nextProps.week &&
      prevProps.totalWeeks === nextProps.totalWeeks &&
      prevProps.rir === nextProps.rir &&
      prevProps.userMesocycleDayCurrent.id ===
        nextProps.userMesocycleDayCurrent.id &&
      prevProps.isHistory === nextProps.isHistory &&
      JSON.stringify(prevProps.days) === JSON.stringify(nextProps.days) &&
      JSON.stringify(prevProps.userMesocycleExercises) ===
        JSON.stringify(nextProps.userMesocycleExercises)
    );
  },
  modalCalender: (
    prevProps: ModalCalenderMesocycleProps,
    nextProps: ModalCalenderMesocycleProps,
  ) => {
    return (
      prevProps.show === nextProps.show &&
      prevProps.isHistory === nextProps.isHistory &&
      prevProps.userMesocycle.id === nextProps.userMesocycle.id &&
      prevProps.userMesocycleDayCurrent.id ===
        nextProps.userMesocycleDayCurrent.id &&
      JSON.stringify(prevProps.userMesocycleDays) ===
        JSON.stringify(nextProps.userMesocycleDays) &&
      JSON.stringify(prevProps.userMesocycleExercises) ===
        JSON.stringify(nextProps.userMesocycleExercises)
    );
  },
};
export interface OptionsExerciseProps {
  addExercise: () => void;
  dismissWorkout: () => void;
  show: boolean;
  mesocycleStatus: () => void;
  skipWorkout: () => void;
}
export interface BottomBtnProps {
  src: any;
  title: string;
  onPress?: () => void;
  marginTop?: number;
}
export interface OptionsModalProps {
  type: string;
  show: boolean;
  close: () => void;
  item: ItemStartWorkout;
  data: ItemStartWorkout[];
  moveClick: (repeat: boolean) => void;
}
export interface GroupMasocycleProps {
  value: string;
  label: string;
}
