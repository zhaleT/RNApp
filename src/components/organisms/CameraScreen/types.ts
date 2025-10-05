import type {CameraProps} from 'react-native-vision-camera';

export type {
  Frame,
  FrameProcessor,
  FrameProcessorPlugin,
} from 'react-native-vision-camera';

export interface PoseDetectionOptions {
  // @default 'STREAM_MODE'
  mode?: 'STREAM_MODE' | 'SINGLE_IMAGE_MODE';
  // @default 'ACCURATE'
  performanceMode?: 'FAST' | 'ACCURATE';
}

export type PosePoint = {
  x: number;
  y: number;
};

export type PoseDetectionResult = {
  // Upper body points
  leftShoulderPosition?: PosePoint;
  rightShoulderPosition?: PosePoint;
  leftElbowPosition?: PosePoint;
  rightElbowPosition?: PosePoint;
  leftWristPosition?: PosePoint;
  rightWristPosition?: PosePoint;

  // Lower body points
  leftHipPosition?: PosePoint;
  rightHipPosition?: PosePoint;
  leftKneePosition?: PosePoint;
  rightKneePosition?: PosePoint;
  leftAnklePosition?: PosePoint;
  rightAnklePosition?: PosePoint;

  // Face points
  nosePosition?: PosePoint;
  leftEyePosition?: PosePoint;
  rightEyePosition?: PosePoint;
  leftEyeInnerPosition?: PosePoint;
  rightEyeInnerPosition?: PosePoint;
  leftEyeOuterPosition?: PosePoint;
  rightEyeOuterPosition?: PosePoint;
  leftMouthPosition?: PosePoint;
  rightMouthPosition?: PosePoint;

  // Hand points
  leftPinkyPosition?: PosePoint;
  rightPinkyPosition?: PosePoint;
  leftIndexPosition?: PosePoint;
  rightIndexPosition?: PosePoint;
  leftThumbPosition?: PosePoint;
  rightThumbPosition?: PosePoint;

  // Foot points
  leftHeelPosition?: PosePoint;
  rightHeelPosition?: PosePoint;
  leftFootIndexPosition?: PosePoint;
  rightFootIndexPosition?: PosePoint;
};

export type CameraTypes = {
  callback: Function;
  options: PoseDetectionOptions;
} & CameraProps;
