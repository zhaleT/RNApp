import { userCustomExerciseModel } from '~/store/userCustomExercise/userCustomExerciseSlice';
import { userMesocycleModel } from '~/store/userMesocycle/userMesocycleSlice';

export interface Exercise {
  name: string;
  group: string;
  equipmentId: number;
  id: string;
  description: string;
  bodyweight: number;
  count?: number;
  targetMuscleGroup: string;
}
export interface WorkoutPlanType {
  id: number;
  titleofmesocycle: string;
  bodypart: string;
  dayoftheweek: string;
  gender: string;
  workoutperweek: number;
  progressionrate: string;
}
export interface UserMesocyclesItem {
  value: string;
  label: string;
  item: userMesocycleModel;
}
export interface planHandCraftedType {
  selectedPerWeekItem: number;
  perWeekStyleItem: string;
  selectedDayItem: string;
}
export interface CreateMesocycleProps {
  present: string | null | undefined;
  plan: number;
  perWeekStyle: string | undefined;
  day: string | undefined;
  items: CreateMesocycleItemProps[];
}
export interface CreateMesocycleItemProps {
  id: number;
  day?: string;
  groupEx: string;
  exerciseId: string | null;
  equipmentId: number | null;
  exerciseName: string | null;
  indexDay: number;
  index: number;
  progressionRate?: string;
}
export interface ViewCardCreateMesocycleProps {
  dayItems: CreateMesocycleItemProps[];
  setShowDeleteMesocycle: (item: ShowDeleteMesocycleProps) => void;
  changeDay: (item: MesocycleListProps, value: string) => void;
  setShowMoreMuscle: (item: ShowMoreMuscleProps) => void;
  changeSortItem: (datas: MesocycleListProps[]) => void;
  loading: boolean;
  clicExercise: (
    val: string,
    id: number,
    exist: boolean,
    selectOneItem: boolean,
    exerciseId: string | null,
  ) => void;
  progressions: ProgressionProps[];
  plan: number;
}
export interface ProgressionProps {
  group: string;
  primary: boolean;
}
export interface ShowMoreMuscleProps {
  show: boolean;
  id: number;
}
export interface ShowDeleteMesocycleProps {
  show: boolean;
  item: any;
  isDay: boolean;
}
export interface MesocycleProps {
  itemsVal: (Exercise | userCustomExerciseModel)[];
  idItem: number;
  exist: boolean;
}
export interface MesocycleItemProps {
  listData: MesocycleListProps;
  index: number;
  isDragging: boolean;
  draggedItem: DraggedItemProps | null;
  dropTargetIndex: any;
  changeDay: (item: MesocycleListProps, val: string) => void;
  addMasocycleGroup: any;
  clicExercise: any;
  progressions: any;
  preview: boolean;
  handleDrop: (
    sourceListId: number,
    targetListId: number,
    sourceIndex: number,
    targetIndex: number,
  ) => void;
  autoScroll: (dragX: any) => void;
  onDragItemStart: (item: any, listId: number, index: number) => void;
  onDragCardStart: (
    card: MesocycleListProps,
    listId: number,
    index: number,
  ) => void;
  onDragEnd: () => void;
  onReceiveDragOver: (event: any, listData: MesocycleListProps) => void;
  onReceiveDragDrop: (event: any, listData: MesocycleListProps) => void;
  deletedItem: (
    item: MesocycleListProps | DraggedItemProps,
    isDay: boolean,
  ) => void;
  onReceiveDragCardDrop: (event: any, listData: MesocycleListProps) => void;
}
export interface DraggedItemProps {
  equipmentId: number;
  exerciseId: string;
  exerciseName: string;
  groupEx: string;
  id: number | string;
  index: number;
  indexDay: number;
  sourceIndex: number;
  sourceListId: number;
  targetListId?: number;
  targetIndex?: number;
  type: string;
}
export interface MesocycleListProps {
  day: string;
  id: number | string;
  items: DraggedItemProps[];
}
export interface MesocycleCardProps {
  item: MesocycleListProps;
  deletedItem: (
    item: MesocycleListProps | DraggedItemProps,
    isDay: boolean,
  ) => void;
  changeDay: (item: MesocycleListProps, val: string) => void;
  addMasocycleGroup: (group: number) => void;
  clicExercise: (
    val: string,
    id: number | string,
    exerciseId: string | null,
  ) => void;
  progressions: ProgressionProps[];
  preview: boolean;
  currentItems: DraggedItemProps[];
  ITEM_HEIGHT: number;
  handleDrop: (
    sourceListId: number,
    targetListId: number,
    sourceIndex: number,
    targetIndex: number,
  ) => void;
  autoScroll: (dragX: any) => void;
  draggedItem: DraggedItemProps | null;
  onDragStart: (item: any, listId: number, index?: number) => void;
  onDragEnd: () => void;
  onListHover?: (hoverIndex: number | null) => void;
}
export interface MesocycleDataListProps {
  data: CreateMesocycleItemProps[];
  deletedItem: (
    item: MesocycleListProps | DraggedItemProps,
    isDay: boolean,
  ) => void;
  changeDay: (item: MesocycleListProps, value: string) => void;
  addMasocycleGroup: (id: number) => void;
  changeSortItem: (datas: MesocycleListProps[]) => void;
  clicExercise: (val: string, id: number, exerciseId: string | null) => void;
  loading: boolean;
  progressions: ProgressionProps[];
  preview: boolean;
  addDay: () => void;
}
export interface MesocycleCardItemProps {
  deleteItemData: () => void;
  item: DraggedItemProps;
  clicExercise: () => void;
  progressions: ProgressionProps[];
  preview: boolean;
}
