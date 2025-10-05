import {userCustomExerciseModel} from '~/store/userCustomExercise/userCustomExerciseSlice';

export interface Exercise {
  name: string;
  group: string;
  equipmentId: number;
  id: string;
  description: string;
  bodyweight: number;
  count?: number;
}
export interface RouteParams {
  group: string;
  selectOneItem: boolean;
  exerciseId: string;
  addExercises: (
    dataSelected: (userCustomExerciseModel | Exercise)[],
    check: boolean,
  ) => void;
  closeModal: () => void;
  showRepeat: boolean;
}
export interface ExerciseDetailRouteParams {
  exerciseItem: userCustomExerciseModel | Exercise;
  addExercises: (
    dataSelected: (userCustomExerciseModel | Exercise)[],
    check: boolean,
  ) => void;
}
export interface ExercisesProps {
  data: (userCustomExerciseModel | Exercise)[];
  setIsBlur: (isBlur: boolean) => void;
  selectItems: (item: userCustomExerciseModel | Exercise) => void;
  items: (userCustomExerciseModel | Exercise)[];
  filter: FilterProps;
  addExercises: (
    dataSelected: (userCustomExerciseModel | Exercise)[],
    check: boolean,
  ) => void;
  check: boolean;
}
export interface FilterProps {
  group: string;
  author: string;
  type: string;
}

export interface FilterExercisesProps {
  show: boolean;
  close: () => void;
  apply: (group: string, author: string, type: string) => void;
  group: string;
  author: string;
  type: string;
  clearItems: () => void;
}
export interface FilterExerciseItemProps {
  header: string;
  items: string[][];
  itemEx: string;
  onPress: (item: string) => void;
}
export interface FilterExerciseProps {
  setBlur: any;
  showDateit: any;
  customExercise: () => void;
  data: (userCustomExerciseModel | Exercise)[];
  selectItems: (item: userCustomExerciseModel | Exercise) => void;
  items: (userCustomExerciseModel | Exercise)[];
}
export interface Equipment {
  id: string;
  name: string;
  category: string;
  subcategory: string;
  image: string;
}
export interface DropdownType {
  value: string;
  label: string;
}
export interface DropdownAddProps {
  onChange: (group: string) => void;
  data: DropdownType[];
  firstValue: DropdownType | undefined;
}
export interface ButtonAddProps {
  nameS: string;
  maxtextArea: boolean;
  register: any;
  formState: any;
}
export interface AddItemProps {
  register: any;
  formState: any;
  setGroup: (group: string) => void;
  group: string;
  setExerciseType: (type: string) => void;
  exerciseT: string;
}
