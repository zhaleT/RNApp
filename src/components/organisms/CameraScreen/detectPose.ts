import {Platform} from 'react-native';
import type {Frame, FrameProcessorPlugin} from 'react-native-vision-camera';
import {VisionCameraProxy} from 'react-native-vision-camera';

const LINKING_ERROR: string =
  `The package '@scottjgilroy/react-native-vision-camera-v4-pose-detection' doesn't seem to be linked. Make sure: \n\n` +
  Platform.select({ios: "- You have run 'pod install'\n", default: ''}) +
  '- You rebuilt the app after installing the package\n' +
  '- You are not using Expo Go\n';

const plugin: FrameProcessorPlugin | undefined =
  VisionCameraProxy.initFrameProcessorPlugin('detectPose', {});

console.log('🚀 Plugin initialized:', plugin ? 'SUCCESS' : 'FAILED');

export function detectPose(frame: Frame) {
  'worklet';

  console.log('🎯 detectPose called, plugin:', plugin ? 'EXISTS' : 'NULL');

  if (plugin == null) {
    throw new Error(LINKING_ERROR);
  }

  try {
    // @ts-ignore
    const result = plugin.call(frame, {});
    console.log('✅ Plugin returned:', typeof result);
    console.log('📊 Pose points:', Object.keys(result || {}).length);
    return result;
  } catch (error) {
    console.log('❌ Plugin error:', error);
    throw error;
  }
}
