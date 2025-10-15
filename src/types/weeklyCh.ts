import {
  Camera,
  CameraDevice,
  CameraDeviceFormat,
  FrameProcessor,
} from 'react-native-vision-camera';
import { dietModel } from '~/store/diet/dietSlice';

export interface ProgressBarProps {
  step: number;
  stepArray: any;
  borderRadius?: number;
  width?: number;
}
export interface S2WeeklyProps {
  weight: string;
  onPress: (weight: string) => void;
  onBack: () => void;
  onlyBodyWeight: boolean;
}
export interface S3WeeklyProps {
  mens: number;
  onPress: () => void;
  onPressMens: (value: number) => void;
  onBack: () => void;
}
export interface S4WeeklyProps {
  isSideImage: boolean;
  imageUrl: string;
  submitChekin: () => void;
  setShowCamera: (val: boolean) => void;
}
export interface CameraProps {
  _for: 'front' | 'back' | 'side';
  onConfirm: (imageUri: string) => void;
  images: string[];
  backCamera: () => void;
  auto: boolean;
  setAuto: (val: boolean) => void;
  cameraPosition: CameraPosition;
  setCameraPosition: (val: CameraPosition) => void;
}
export interface UseCameraProps {
  _for: 'front' | 'back' | 'side';
  onConfirm: (imageUri: string) => void;
  auto: boolean;
  cameraPosition: 'front' | 'back';
  setCameraPosition: (val: CameraPosition) => void;
}
export interface ViewCameraProps {
  device?: CameraDevice;
  hasPermission: boolean;
  isActive: boolean;
  counter: number;
  camera: React.RefObject<Camera>;
  torch: boolean;
  onInitialized: () => void;
  format?: CameraDeviceFormat;
  frameProcessor: FrameProcessor;
}
export type CameraPosition = 'back' | 'front';
export interface SummaryProps {
  dietPlanType: {
    value: number;
    label: string;
    descreiption: string;
  };
  amountCarb: number | null;
  navigation: any;
}
export interface SummaryItems {
  data: dietModel[];
  day: string;
}
