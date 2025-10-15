import * as React from 'react';
import { useRef, useState, useCallback } from 'react';
import { Alert, AppState, AppStateStatus, Dimensions } from 'react-native';
import {
  useCameraDevice,
  useCameraFormat,
  Camera,
  useCameraPermission,
  useFrameProcessor,
  CameraPosition,
} from 'react-native-vision-camera';
import { useIsFocused } from '@react-navigation/core';
import DeviceInfo from 'react-native-device-info';
import ImageResizer from '@bam.tech/react-native-image-resizer';
import { detectPose } from '../detectPose';
import { UseCameraProps } from '~/types/weeklyCh';
import { useSharedValue, worklet } from 'react-native-worklets-core';
import Sound from 'react-native-sound';

const height = Dimensions.get('screen').height;
const width = Dimensions.get('screen').width;

// ✅ Global instances
let soundInstance: Sound | null = null;
let soundCameraInstance: Sound | null = null;

export const useCamera = ({
  _for,
  onConfirm,
  auto,
  cameraPosition,
  setCameraPosition,
}: UseCameraProps) => {
  const camera = useRef<Camera>(null);
  const [isForeground, setIsForeground] = useState(true);
  const [isActive, setIsActive] = useState(false);
  const [counter, setCounter] = useState(3);
  const [torch, setTorch] = useState(false);
  const { hasPermission, requestPermission } = useCameraPermission();
  const [isCameraInitialized, setIsCameraInitialized] = useState(false);
  const device = useCameraDevice(cameraPosition);
  const isFocused = useIsFocused();
  const [shouldStartCounter, setShouldStartCounter] = useState(false);

  // ✅ States برای track کردن load شدن صداها
  const [isBeepReady, setIsBeepReady] = useState(false);
  const [isCameraSoundReady, setIsCameraSoundReady] = useState(false);

  const poseDetected = useSharedValue(false);

  // ✅ تابع بهبود یافته برای load کردن beep
  const prepareSound = React.useCallback(() => {
    try {
      if (!soundInstance) {
        Sound.setCategory('Playback', true);

        soundInstance = new Sound(
          'beep.mp3', // ✅ نام فایل با extension
          Sound.MAIN_BUNDLE, // ✅ آرگومان دوم
          error => {
            if (error) {
              setIsBeepReady(false);
              return;
            }
            setIsBeepReady(true);
          },
        );
      }
    } catch (error) {
      setIsBeepReady(false);
    }
  }, []);

  // ✅ تابع بهبود یافته برای load کردن camera sound
  const prepareCameraSound = React.useCallback(() => {
    if (!soundCameraInstance) {
      Sound.setCategory('Playback', true);

      soundCameraInstance = new Sound(
        'camerashutter.mp3', // ✅ نام فایل با extension
        Sound.MAIN_BUNDLE, // ✅ آرگومان دوم
        error => {
          if (error) {
            return;
          }

          setIsCameraSoundReady(true);
        },
      );
    }
  }, []);

  // ✅ تابع جدید BeepButton که از soundInstance استفاده می‌کند
  const playBeep = React.useCallback(() => {
    if (!soundInstance) {
      return;
    }

    if (!isBeepReady || !soundInstance.isLoaded()) {
      return;
    }

    soundInstance.stop(); // توقف پخش قبلی
    soundInstance.setCurrentTime(0);
    soundInstance.setVolume(1.0);

    soundInstance.play(success => {
      if (success) {
      } else {
      }
    });
  }, [isBeepReady]);

  // ✅ تابع جدید برای پخش camera sound
  const playCameraSound = React.useCallback(() => {
    if (!soundCameraInstance) {
      return;
    }

    if (!isCameraSoundReady || !soundCameraInstance.isLoaded()) {
      return;
    }

    soundCameraInstance.stop();
    soundCameraInstance.setCurrentTime(0);
    soundCameraInstance.setVolume(1.0);

    soundCameraInstance.play(success => {});
  }, [isCameraSoundReady]);

  // // ✅ Load صداها در mount
  React.useEffect(() => {
    prepareSound();
    prepareCameraSound();

    return () => {
      if (soundInstance) {
        soundInstance.release();
        soundInstance = null;
      }
      if (soundCameraInstance) {
        soundCameraInstance.release();
        soundCameraInstance = null;
      }
    };
  }, [prepareSound, prepareCameraSound]);

  const onMediaCaptured = useCallback(async () => {
    try {
      if (!camera?.current || !isActive || !isCameraInitialized) {
        return;
      }
      const photo = await camera.current.takePhoto({
        qualityPrioritization: 'speed',
        flash: torch ? 'on' : 'off',
        enableAutoRedEyeReduction: true,
        enableShutterSound: false,
      });
      if (photo?.path) {
        const deviceManufacturer = await DeviceInfo.getManufacturer();
        if (['Samsung', 'samsung'].includes(deviceManufacturer)) {
          ImageResizer.createResizedImage(
            'file://' + photo.path,
            width,
            height,
            'JPEG',
            100,
            photo.isMirrored ? 90 : 0,
          )
            .then(response => {
              onConfirm('file://' + response?.path);
            })
            .catch(err => {});
        } else {
          onConfirm('file://' + photo?.path);
        }
        setIsActive(false);
        setIsCameraInitialized(false);
      }

      if (!photo?.path) {
        throw new Error('عکس‌برداری ناموفق بود');
      }
    } catch (error) {
      setIsActive(false);
      setIsCameraInitialized(false);
      setShouldStartCounter(false);
      setCounter(3);
    }
  }, [isActive, torch, onConfirm, isCameraInitialized]);

  // ✅ Counter effect با استفاده از playBeep و playCameraSound
  React.useEffect(() => {
    let intervalId: NodeJS.Timeout;
    let isMounted = true;

    if (shouldStartCounter && counter > 0) {
      playBeep();

      intervalId = setInterval(() => {
        setCounter(prev => {
          if (!isMounted) return prev;

          if (prev > 1) {
            playBeep();
          }
          return prev - 1;
        });
      }, 1000);
    }

    if (counter === 0 && isMounted) {
      playCameraSound();

      setTimeout(() => {
        if (isMounted) {
          onMediaCaptured();
          setShouldStartCounter(false);
          setCounter(3);
        }
      }, 200);
    }

    return () => {
      isMounted = false;
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [shouldStartCounter, counter, playBeep, playCameraSound, onMediaCaptured]);

  React.useEffect(() => {
    if (!auto) {
      setShouldStartCounter(false);
      setCounter(3);
    }
  }, [auto]);
  React.useEffect(() => {
    return () => {
      if (camera.current) {
        camera.current = null;
      }
      if (soundInstance) {
        soundInstance.stop();
        soundInstance.release();
        soundInstance = null;
      }
      if (soundCameraInstance) {
        soundCameraInstance.stop();
        soundCameraInstance.release();
        soundCameraInstance = null;
      }
    };
  }, []);
  React.useEffect(() => {
    const onChange = (state: AppStateStatus): void => {
      setIsForeground(state === 'active');
    };
    const listener = AppState.addEventListener('change', onChange);
    return () => listener.remove();
  }, [setIsForeground]);

  React.useEffect(() => {
    if (!hasPermission) {
      requestPermission();
    }
    setIsActive(isFocused && isForeground);
  }, [hasPermission, isFocused, isForeground, requestPermission]);

  const screenAspectRatio =
    Dimensions.get('screen').height / Dimensions.get('window').width;
  const format = useCameraFormat(device, [
    { fps: 60 },
    { videoAspectRatio: screenAspectRatio },
    { videoResolution: 'max' },
    { photoAspectRatio: screenAspectRatio },
    {
      photoResolution: {
        width: 300,
        height: 500,
      },
    },
  ]);

  const onFlipCameraPressed = useCallback(() => {
    setCameraPosition((prev: CameraPosition) =>
      prev === 'back' ? 'front' : 'back',
    );
  }, [setCameraPosition]);

  const onInitialized = useCallback(() => {
    setIsCameraInitialized(true);
  }, []);

  React.useEffect(() => {
    const checkPoseDetected = () => {
      if (poseDetected.value) {
        setShouldStartCounter(true);
        poseDetected.value = false;
      }
    };

    const interval = setInterval(checkPoseDetected, 50);
    return () => clearInterval(interval);
  }, [poseDetected, _for]);
  React.useEffect(() => {
    console.log('═══════════════════════════════');
    console.log('🎛️ States:');
    console.log('  auto:', auto);
    console.log('  shouldStartCounter:', shouldStartCounter);
    console.log('  isActive:', isActive);
    console.log('  isCameraInitialized:', isCameraInitialized);
    console.log('  device exists:', !!device);
    console.log('  format exists:', !!format);
    console.log('  _for:', _for);
    console.log('═══════════════════════════════');
  }, [
    auto,
    shouldStartCounter,
    isActive,
    isCameraInitialized,
    device,
    format,
    _for,
  ]);

  const frameProcessor = useFrameProcessor(
    frame => {
      'worklet';
      // try {
      if (auto && !shouldStartCounter) {
        debugger;
        const data = detectPose(frame);
        // Alert.alert('Pose Data', JSON.stringify(data));
        const findAngle = (A: any, B: any, C: any) => {
          'worklet';
          if (!A?.x || !A?.y || !B?.x || !B?.y || !C?.x || !C?.y) {
            return 0;
          }

          if (
            typeof A.x !== 'number' ||
            typeof A.y !== 'number' ||
            typeof B.x !== 'number' ||
            typeof B.y !== 'number' ||
            typeof C.x !== 'number' ||
            typeof C.y !== 'number'
          ) {
            return 0;
          }

          const AB = Math.sqrt(Math.pow(B.x - A.x, 2) + Math.pow(B.y - A.y, 2));
          const BC = Math.sqrt(Math.pow(B.x - C.x, 2) + Math.pow(B.y - C.y, 2));
          const AC = Math.sqrt(Math.pow(C.x - A.x, 2) + Math.pow(C.y - A.y, 2));

          if (AB === 0 || BC === 0) return 0;

          const cosAngle = (BC * BC + AB * AB - AC * AC) / (2 * BC * AB);
          const clampedCos = Math.max(-1, Math.min(1, cosAngle));

          return Math.acos(clampedCos);
        };
        console.log('datadatadata1234', data);
        if (!data || Object.keys(data).length === 0) {
          return;
        }

        if (_for === 'back') {
          const namePositionLeftDown = [
            'leftHipPosition',
            'leftKneePosition',
            'leftAnklePosition',
          ];
          const namePositionLeftTop = [
            'leftShoulderPosition',
            'leftElbowPosition',
            'leftWristPosition',
          ];
          const namePositionRightDown = [
            'rightHipPosition',
            'rightKneePosition',
            'rightAnklePosition',
          ];
          const namePositionRightTop = [
            'rightShoulderPosition',
            'rightElbowPosition',
            'rightWristPosition',
          ];

          const angleLeftDown =
            (findAngle(
              data[namePositionLeftDown[0]],
              data[namePositionLeftDown[1]],
              data[namePositionLeftDown[2]],
            ) *
              180) /
            Math.PI;

          const angleRightDown =
            (findAngle(
              data[namePositionRightDown[0]],
              data[namePositionRightDown[1]],
              data[namePositionRightDown[2]],
            ) *
              180) /
            Math.PI;

          const angleLeftTop =
            (findAngle(
              data[namePositionLeftTop[0]],
              data[namePositionLeftTop[1]],
              data[namePositionLeftTop[2]],
            ) *
              180) /
            Math.PI;

          const angleRightTop =
            (findAngle(
              data[namePositionRightTop[0]],
              data[namePositionRightTop[1]],
              data[namePositionRightTop[2]],
            ) *
              180) /
            Math.PI;

          if (
            angleLeftDown > 140 &&
            angleLeftDown < 190 &&
            angleRightDown > 140 &&
            angleRightDown < 190 &&
            angleLeftTop > 60 &&
            angleLeftTop < 100 &&
            angleRightTop > 60 &&
            angleRightTop < 100
          ) {
            poseDetected.value = true;
          }
        } else if (_for === 'front') {
          debugger;
          const namePositionLeftDown = [
            'leftHipPosition',
            'leftKneePosition',
            'leftAnklePosition',
          ];
          const namePositionLeftTop = [
            'leftShoulderPosition',
            'leftElbowPosition',
            'leftWristPosition',
          ];
          const namePositionRightDown = [
            'rightHipPosition',
            'rightKneePosition',
            'rightAnklePosition',
          ];
          const namePositionRightTop = [
            'rightShoulderPosition',
            'rightElbowPosition',
            'rightWristPosition',
          ];

          const leftArmAngle =
            (findAngle(
              data[namePositionLeftTop[0]],
              data[namePositionLeftTop[1]],
              data[namePositionLeftTop[2]],
            ) *
              180) /
            Math.PI;

          const rightArmAngle =
            (findAngle(
              data[namePositionRightTop[0]],
              data[namePositionRightTop[1]],
              data[namePositionRightTop[2]],
            ) *
              180) /
            Math.PI;

          const leftShoulderAngle =
            (findAngle(
              data[namePositionLeftDown[0]],
              data[namePositionLeftTop[0]],
              data[namePositionLeftTop[1]],
            ) *
              180) /
            Math.PI;

          const rightShoulderAngle =
            (findAngle(
              data[namePositionRightDown[0]],
              data[namePositionRightTop[0]],
              data[namePositionRightTop[1]],
            ) *
              180) /
            Math.PI;

          if (
            leftArmAngle >= 30 &&
            leftArmAngle <= 90 &&
            rightArmAngle >= 30 &&
            rightArmAngle <= 90 &&
            leftShoulderAngle >= 100 &&
            leftShoulderAngle <= 150 &&
            rightShoulderAngle >= 60 &&
            rightShoulderAngle <= 150
          ) {
            poseDetected.value = true;
          }
        } else if (_for === 'side') {
          const namePositionLeftDown = [
            'leftHipPosition',
            'leftKneePosition',
            'leftAnklePosition',
          ];
          const namePositionLeftTop = [
            'leftShoulderPosition',
            'leftElbowPosition',
            'leftWristPosition',
          ];
          const namePositionRightDown = [
            'rightHipPosition',
            'rightKneePosition',
            'rightAnklePosition',
          ];
          const namePositionRightTop = [
            'rightShoulderPosition',
            'rightElbowPosition',
            'rightWristPosition',
          ];

          const angleLeftDown =
            (findAngle(
              data[namePositionLeftDown[0]],
              data[namePositionLeftDown[1]],
              data[namePositionLeftDown[2]],
            ) *
              180) /
            Math.PI;

          const angleRightDown =
            (findAngle(
              data[namePositionRightDown[0]],
              data[namePositionRightDown[1]],
              data[namePositionRightDown[2]],
            ) *
              180) /
            Math.PI;

          const angleLeftTop =
            (findAngle(
              data[namePositionLeftTop[0]],
              data[namePositionLeftTop[1]],
              data[namePositionLeftTop[2]],
            ) *
              180) /
            Math.PI;

          const angleRightTop =
            (findAngle(
              data[namePositionRightTop[0]],
              data[namePositionRightTop[1]],
              data[namePositionRightTop[2]],
            ) *
              180) /
            Math.PI;

          if (
            angleLeftDown > 170 &&
            angleLeftDown < 190 &&
            angleRightDown > 170 &&
            angleRightDown < 190 &&
            ((angleLeftTop > 85 && angleLeftTop < 95) ||
              (angleRightTop > 85 && angleRightTop < 95))
          ) {
            poseDetected.value = true;
          }
        }
      }
      // } catch (error) {}
    },
    [auto, shouldStartCounter, _for, poseDetected],
  );

  return {
    camera,
    isActive,
    auto,
    counter,
    device,
    onFlipCameraPressed,
    onMediaCaptured,
    hasPermission,
    frameProcessor,
    format,
    onInitialized,
    isCameraInitialized,
    torch,
    setTorch,
    setIsCameraInitialized,
  };
};
