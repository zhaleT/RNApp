export interface EventStep1 {
  persentWeight: number;
  showBtn: boolean;
  showModal: boolean;
  showWeight: boolean;
  showAge: boolean;
  weight: string;
  age: string;
  ageConfirm: string;
  errorWeight: boolean;
  setBlur: boolean;
}
export interface EventStep1Action extends Partial<EventStep1> {}
export interface RadioButtonItemProps {
  textTitle: string;
  value: number;
  changeValue: (val: number) => void;
  persentWeight: number;
}
export interface CardImageProps {
  source: any;
  textTitle: string;
  value: number;
  changeValue: (val: number) => void;
  persentWeight: number;
}
export interface CardImagesProps {
  changeValue: (val: number) => void;
  persentWeight: number;
}
export interface EventStep4 {
  showStartDate: boolean;
  showEndDate: boolean;
  showTargetWeight: boolean;
  dateStart: string;
  dateEnd: string;
  weight: string;
  targetWeight: number | null;
  dateStartConfirm: string;
  dateEndConfirm: string;
}
export interface EventStep4Action extends Partial<EventStep4> {}
export interface OnboardingDeitTimeItemProps {
  timeStart: string;
  timeEnd: string;
  selectDays?: string[];
  isDelete?: boolean;
  id: number;
  days?: string[];
}
export interface ActivityLevelItemProps {
  id: number;
  value: string;
  days: string[];
  isDelete: boolean;
}
export interface OnboardingDeitTimeProps {
  submite: (
    timeValue: string,
    timeEnd: string,
    days: string[],
    id: number,
  ) => void;
  item: OnboardingDeitTimeItemProps;
  isSleep: boolean;
  error: {
    id: number | null;
    error: boolean;
  };
  deleteItem: (id: number) => void;
  isWorkout: boolean;
  showContinue: (val: boolean) => void;
}
export interface WorkoutItemProps {
  items: OnboardingDeitTimeItemProps[];
  changeItem: (
    timeStart: string,
    timeEnd: string,
    days: string[],
    id: number,
  ) => void;
  error: {
    id: number | null;
    error: boolean;
  };
  deleteItem: (id: number) => void;
  setShowBtnContinue: (value: boolean) => void;
}
export interface CardItemMealProps {
  item: string;
  dayValues: {day: string; value: number}[];
  changeValue: (day: string, value: number) => void;
}
export interface TimeStateProps {
  showTime: boolean;
  dayValues: string[];
  time: string | null;
}
export type TimeAction = Partial<TimeStateProps>;
export interface DietItem {
  id: string;
  onboardingId: string;
  day: string;
  proteinT: number;
  carbsT: number;
  fatT: number;
  time: string;
  userId: string;
  typeDiet: DietType;
  isSaveDB: boolean;
  isDelete: boolean;
}

export type DietType = 'keto' | 'balanced' | 'lowCarb' | 'highProtein';

export interface DietItemWithIndex extends DietItem {
  index: number;
}
export interface DietItemProps {
  onboardingId: string;
  day: string;
  protein: number;
  carbs: number;
  fat: number;
  time: string;
  timeNumer: number;
  userId: string;
  type: string;
}
export interface DietProps {
  day: string;
  value: {
    type: string;
    timeNumer: number;
    time: string;
  }[];
}
export interface OnboardingDeitActivityProps {
  submite: (value: string, days: string[], id: number) => void;
  item: ActivityLevelItemProps;
  endScrol: () => {};
  error: {
    id: number | null;
    error: boolean;
  };
  deleteItem: (id: number) => void;
}
