import {Dispatch, SetStateAction} from 'react';
import {userMesocycleDayModel} from '~/store/userMesocycleDays/userMesocycleDaysSlice';

export interface RouteParams {
  previewWorkout: userMesocycleDayModel;
  fromHome: boolean;
  name: string;
}
export interface Exercise {
  name: string;
  group: string;
  equipmentId: number;
  exerciseId: string;
  userMesocycleDayId: string;
  id: string;
  description: string;
  date: string;
  week: number;
  index: number;
  start: boolean;
  isGenerateSets: boolean;
}

export interface ListExerciseCardProps {
  exercises: Exercise[];
  setBlur: Dispatch<SetStateAction<boolean>>;
  paddinBottom: number;
}
export interface ExerciseCardProps {
  children?: any;
  iconSource?: any;
  modelInput?: any;
  onLine?: any;
  sets?: number;
  fromPrev?: boolean;
  group?: string;
  isGenerateSets?: boolean;
}
export interface ExerciseSetsRIRProps {
  sets?: number;
  group?: string;
  showModalRIR?: (value: boolean) => void;
  addComment?: () => void;
}
