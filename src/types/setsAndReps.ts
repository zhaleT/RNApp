import {RefObject} from 'react';
import {FieldValues, FormState, UseFormRegister} from 'react-hook-form';
import {ScrollView} from 'react-native';
import {userModel} from '~/store/user/userSlice';
import {userCustomExerciseModel} from '~/store/userCustomExercise/userCustomExerciseSlice';
import {userMesocycleModel} from '~/store/userMesocycle/userMesocycleSlice';
import {userMesocycleDayModel} from '~/store/userMesocycleDays/userMesocycleDaysSlice';
import {userMesocycleExercisesModel} from '~/store/userMesocycleExercises/userMesocycleExercisesSlice';
import {userSetHistoryLogsModel} from '~/store/userSetHistoryLogs/userSetHistoryLogsSlice';

export interface Exercise {
  name: string;
  group: string;
  equipmentId: number;
  id: string;
  description: string;
  bodyweight: number;
}
export interface ExerciseInfoParams {
  exerciseMeso: any;
  showModalRIR: (value: boolean) => void;
  exercise: Exercise | userCustomExerciseModel | null;
  addComment: () => void;
}
export interface FeedbackParams {
  exercise: userMesocycleExercisesModel | null;
  show: boolean;
  type: number[];
  idSoreness: string | null;
  showBtn: boolean;
  clickInfoFeedback: boolean;
}
export interface Feedback {
  type: number[];
  idSoreness: string;
}

export interface ScrollViewContentProps {
  scrollViewRef: RefObject<ScrollView>;
  handleScroll: (event: any) => void;
  dataExercise: userMesocycleExercisesModel;
  setShowModalRIR: (show: boolean) => void;
  showFeedback: (type: number[], idSoreness: string | null) => void;
  clickFeedback: (showBtn: boolean) => void;
  setRemoveSet: (show: boolean, id: string) => void;
  setSkipSet: (show: boolean, id: string) => void;
  setShowModalInfo: (show: boolean, txt: string, title: string) => void;
  scrollToPosition: (yPosition: any) => void;
  setShowInfoMyorep: (val: boolean) => void;
  dataExerciseInfo: userCustomExerciseModel | Exercise | null;
  clickLog: (
    itemEx: userSetHistoryLogsModel,
    exercise: userMesocycleExercisesModel,
    userMesocycleExerciseSets: userSetHistoryLogsModel[],
    itemSetActive: string,
    setHistory: userSetHistoryLogsModel[],
  ) => void;
}
export interface FeedbackProps {
  show: boolean;
  exercise: userMesocycleExercisesModel;
  close: any;
  type: number[];
  idSoreness?: string | null;
  showBtn?: boolean;
  clickInfoFeedback?: boolean;
  isSkipAllSets?: boolean;
}
export interface QuestionProps {
  header: string;
  text: string;
  type: number;
  setShowDesc?: (item: ShowDescProps) => void;
  removeEnter: (item: string) => string;
  showBtn: boolean | undefined;
  pain: string;
  sorenessQ: string;
  pumpRatingQ: string;
  workloadQ: string;
  clickItem: (question: number, lable: string) => void;
  group: string;
}
export interface ShowDescProps {
  show: boolean;
  typeDesc: number;
  title: string;
  data: ShowDescDataProps[];
}
export interface ShowDescItemsProps {
  question: number;
  data: {
    value: number;
    lable: string;
  }[];
  showBtn: boolean | undefined;
  pain: string;
  sorenessQ: string;
  pumpRatingQ: string;
  workloadQ: string;
  clickItem: (question: number, lable: string) => void;
  removeEnter: (item: string) => string;
}
export interface ShowDescDataProps {
  title: string;
  desc: string;
}
export interface SetsAndRepsSelectorProps {
  exercise: userMesocycleExercisesModel;
  showFeedback: (type: number[], idSoreness: string | null) => void;
  clickFeedback: (showBtn: boolean) => void;
  clickBodyWight: () => void;
  clickAssistant: () => void;
  setRemoveSet: (show: boolean, id: string) => void;
  getIndexActiveItem: (value: number | null) => void;
  onPressIcons: (txt: string) => void;
  setSkipSet: (show: boolean, id: string) => void;
  bodyweight: number | null;
  clickLog: (
    itemEx: userSetHistoryLogsModel,
    exercise: userMesocycleExercisesModel,
    userMesocycleExerciseSets: userSetHistoryLogsModel[],
    itemSetActive: string,
    setHistory: userSetHistoryLogsModel[],
  ) => void;
}
export interface HistoryProps {
  exerciseHistory: userMesocycleExercisesModel[];
  clickFeedback: (item: userMesocycleExercisesModel, showBtn: boolean) => void;
  clickBodyWight: () => void;
  clickAssistant: () => void;
  exercise: userMesocycleExercisesModel;
}
export interface SetsAndRepsSelectorItemProps {
  item: userSetHistoryLogsModel;
  index: number;
  showDeleteSkip: boolean;
  menuActions: string[];
  userMesocycle: userMesocycleModel | null;
  bodyweight: number | null;
  itemSetActive: string;
  week: number | undefined;
  onMenuAction: (
    menuAction: string,
    item: userSetHistoryLogsModel,
    newItem: userSetHistoryLogsModel,
  ) => void;
  clickLog: (item: userSetHistoryLogsModel) => void;
  onPressIcons: (text: string) => void;
  selectItem: (item: userSetHistoryLogsModel) => void;
  activeUserMesocycleDays: userMesocycleDayModel | undefined;
  clickBodyWight: () => void;
  clickAssistant: () => void;
  mu: string | null;
  clickFeedback: (showBtn: boolean) => void;
  weight: string | null;
  setHistory: userSetHistoryLogsModel[];
}
export interface SetsAndRepsSelectorItemHookProps {
  exercise: userMesocycleExercisesModel;
  showFeedback: (type: number[], idSoreness: string | null) => void;
  setRemoveSet: (show: boolean, id: string) => void;
  getIndexActiveItem: (value: number | null) => void;
  setSkipSet: (show: boolean, id: string) => void;
}
export interface ExerciseHistoryProps {
  itemExercise: any;
  showHistory: boolean;
  clickFeedback: (item: userMesocycleExercisesModel, showBtn: boolean) => void;
  clickBodyWight: () => void;
  clickAssistant: () => void;
  exercise?: userMesocycleExercisesModel;
  showMesocycleName: boolean;
  indexSelected?: number | null;
}
export interface ExerciseSetsHistoryProps {
  itemExercise: any;
  mu: string;
  indexSelected?: number | null;
  clickFeedback: (item: userMesocycleExercisesModel, showBtn: boolean) => void;
  weight: string | null;
}
export interface ExerciseDetailInfoProps {
  item: userSetHistoryLogsModel;
  index: number;
  selected?: boolean;
  showTreeDotMenu?: boolean;
  menuActions?: string[];
  onMenuAction?: (text: string) => void;
  selectedMenu?: boolean;
  menuIcons?: any;
  disableItems?: any;
  onPressIcons?: (text: string) => void;
}
export interface ExerciseSetInfoProps {
  item: userSetHistoryLogsModel;
  selected?: boolean;
}

export interface ExerciseHeaderProps {
  nameMesocycle?: string;
  week: string;
  showHistory: boolean;
  userSetHistoryLogsEx: userSetHistoryLogsModel[];
}
export interface ExerciseInfoProps {
  exercisedb: Exercise | userCustomExerciseModel | undefined;
  showHistory: boolean;
  itemExercise: userMesocycleExercisesModel;
  clickFeedback: (item: userMesocycleExercisesModel, showBtn: boolean) => void;
  clickBodyWight: () => void;
  clickAssistant: () => void;

  userSetHistoryLogsEx: userSetHistoryLogsModel[];
}
export interface useSetsAndRepsInputsHookProps {
  disiableItem: boolean;
  item: userSetHistoryLogsModel;
  bodyweight?: number | null;
  updateItem: (itemSet: userSetHistoryLogsModel) => boolean;
  onMenuAction: (
    menuAction: string,
    item: userSetHistoryLogsModel,
    newItem: userSetHistoryLogsModel,
  ) => void;
  setHistory: userSetHistoryLogsModel[];
}
export interface SetsAndRepsInputsProps {
  index: number;
  item: userSetHistoryLogsModel;
  menuActions: string[];
  onMenuAction: (
    menuAction: string,
    item: userSetHistoryLogsModel,
    newItem: userSetHistoryLogsModel,
  ) => void;
  updateItem: (itemSet: userSetHistoryLogsModel) => void;
  menuIcons?: React.JSX.Element[];
  disableItems?: number[];
  disiableItem: boolean;
  onPressIcons?: (text: string) => void;
  week?: number;
  bodyweight: number | null;
  setHistory: userSetHistoryLogsModel[];
}
export interface InputsProps {
  bodyweight?: number | null;
  userSetting?: userModel;
  register: UseFormRegister<FieldValues>;
  formState?: FormState<FieldValues>;
  indexInput?: number;
  setIndexInput: (value: number) => void;
  item?: userSetHistoryLogsModel;
  updateReps?: (text: string) => void;
  convertWeight?: (weight: string) => string;
  disiableItem?: boolean;
  repsOffer?: string | null;
  setOffer?: (value: string) => void;
}
export interface LogButtonProps {
  activeLogSet: boolean;
  updateItemEx: () => void;
}
export interface useSetsAndRepsInputsContainerProps {
  userMesocycleExerciseSets: userSetHistoryLogsModel[];
  menuActions: string[];
  week: number;
  userMesocycle: userMesocycleModel | null;
  bodyweight: number | null;
  itemSetActive: string;
  onMenuAction: (
    menuAction: string,
    item: userSetHistoryLogsModel,
    newItem: userSetHistoryLogsModel,
  ) => void;
  clickLog: (itemEx: userSetHistoryLogsModel) => void;
  onPressIcons: (txt: string) => void;
  selectItem: (item: userSetHistoryLogsModel) => void;
  activeUserMesocycleDays: userMesocycleDayModel | undefined;
  clickBodyWight: () => void;
  clickAssistant: () => void;
  mu: string | null;
  clickFeedback: (showBtn: boolean) => void;
  weight: string | null;
  addSet: () => void;
  setHistory: userSetHistoryLogsModel[];
}
export type EventStateSetAndReps = {
  isBlur: boolean;
  showMoadlFeedback: FeedbackParams;
  showModalRIR: boolean;
  removeSet: {
    show: boolean;
    id: string;
  };
  skipSet: {
    show: boolean;
    id: string;
  };
  showModalInfo: {
    show: boolean;
    txt: string;
    title: string;
  };
  showMesocycleDone: boolean;
  showInfoMyorep: boolean;
  dataExerciseInfo: Exercise | userCustomExerciseModel | null;
};

export type EventActionSetAndReps = Partial<EventStateSetAndReps>;
export type EventStateFeedback = {
  pain: string;
  pumpRatingQ: string;
  workloadQ: string;
  sorenessQ: string;
  cancelFeedback: boolean;
  showDesc: ShowDescProps;
};

export type EventActionFeedback = Partial<EventStateFeedback>;
export type EventStateSetsAndRepsSelector = {
  itemSetActive: string;
  exerciseHistory: userMesocycleExercisesModel[];
  userMesocycleExerciseSets: userSetHistoryLogsModel[];
  setHistory: userSetHistoryLogsModel[];
};

export type EventActionSetsAndRepsSelector =
  Partial<EventStateSetsAndRepsSelector>;
export interface ScrollViewWrapperProps {
  children: React.ReactNode;
  scrollViewRef: RefObject<ScrollView>;
  handleScroll: (event: any) => void;
  marginTop: number;
  dataExerciseInfo: userCustomExerciseModel | Exercise | null;
}
