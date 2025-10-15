import { Platform } from 'react-native';
import type { Frame, FrameProcessorPlugin } from 'react-native-vision-camera';
import { VisionCameraProxy } from 'react-native-vision-camera';

const LINKING_ERROR: string =
  `The package '@scottjgilroy/react-native-vision-camera-v4-pose-detection' doesn't seem to be linked. Make sure: \n\n` +
  Platform.select({ ios: "- You have run 'pod install'\n", default: '' }) +
  '- You rebuilt the app after installing the package\n' +
  '- You are not using Expo Go\n';

const plugin: FrameProcessorPlugin | undefined =
  VisionCameraProxy.initFrameProcessorPlugin('detectPose', {});

export function detectPose(frame: Frame) {
  'worklet';
  console.log('detectPose frameProcessor called');
  if (plugin == null) {
    throw new Error(LINKING_ERROR);
  }
  console.log('detectPose2 frameProcessor called');

  // try {
  // @ts-ignore
  const result = plugin.call(frame, {});
  console.log('detectPose3 frameProcessor called', result);

  return result;
  // } catch (error) {
  //   throw error;
  // }
}
