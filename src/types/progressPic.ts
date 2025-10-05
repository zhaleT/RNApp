import {userModel} from '~/store/user/userSlice';
import {weeklyChekinModel} from '~/store/weeklyChekin/weeklyChekinSlice';

export interface DataItemProps {
  isSubHeader?: boolean;
  headerDate?: string;
  nameUserMesocycle?: string;
  goal?: string;
  indexHeader?: number;
  weekHeader?: boolean;
  week?: number | null;
  avgWeight?: number;
  date?: string;
  weight?: number | null;
  element?: weeklyChekinModel;
  index?: number;
  mens?: number | null;
}
export interface HeightItemsProps {
  index: number;
  minHeigth: number;
  maxHeigth: number;
}
export interface ItemImageProps extends weeklyChekinModel {
  whichPic: string;
}
export interface ItemProgressPicProps {
  item: DataItemProps;
  setShowList: () => void;
  showList: boolean;
  userSetting: userModel;
  selectImage: ItemImageProps[];
  selectItemImage: (item: weeklyChekinModel, type: string) => void;
  index: number;
}
export interface FilterProgressPicProps {
  show: boolean;
  close: () => void;
  apply: (
    data: {
      dateStart: string;
      dateEnd: string;
    },
    typeGoal: number[],
  ) => void;
  dateStart: string;
  dateEnd: string;
  goal: number[];
  clearItems: () => void;
}
export interface FilterDateProps {
  submite: (valS: string, valE: string) => void;
  item: {
    dateStart: string;
    dateEnd: string;
  };
  setError: (val: boolean) => void;
}
export interface ProgressPicCompareImageProps {
  comps: ItemImageProps[];
  showType: string;
  index: number;
}
