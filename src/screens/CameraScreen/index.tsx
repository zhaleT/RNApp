import * as React from 'react';
import { useRef, useState, useCallback } from 'react';
import { StyleSheet, View, TouchableHighlight, Image } from 'react-native';
import {
  PinchGestureHandler,
  PinchGestureHandlerGestureEvent,
  TapGestureHandler,
} from 'react-native-gesture-handler';
import {
  CameraRuntimeError,
  useCameraDevice,
  useCameraFormat,
} from 'react-native-vision-camera';
import { Camera } from 'react-native-vision-camera';
import Reanimated, {
  Extrapolate,
  interpolate,
  useAnimatedGestureHandler,
  useAnimatedProps,
  useSharedValue,
} from 'react-native-reanimated';
import { useEffect } from 'react';
import { useIsForeground } from './hooks/useIsForeground';
import IonIcon from 'react-native-vector-icons/Ionicons';
import { useIsFocused } from '@react-navigation/core';
// import {withNavigation} from 'react-navigation';
import { Colors } from '~/style';
import { scale, verticalScale } from '~/utils/styles';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import { goBack, navigate } from '~/navigation/Methods';
import {
  backOverlay,
  frontOverlay,
  space_16,
  space_20,
  space_32,
  space_4,
  space_40,
  space_44,
  space_52,
  space_60,
  space_8,
} from '~/constants';
import { CameraSwitchSvg } from '~/assets/icons';

const ReanimatedCamera = Reanimated.createAnimatedComponent(Camera);
Reanimated.addWhitelistedNativeProps({
  zoom: true,
});

const SCALE_FULL_ZOOM = 3;

const CameraScreen = (props: any) => {
  const camera = useRef<Camera>(null);
  const { _for, onConfirm } = props?.route?.params;
  const [isCameraInitialized, setIsCameraInitialized] = useState(false);
  const zoom = useSharedValue(0);
  const isFocussed = useIsFocused();
  const isForeground = useIsForeground();
  const isActive = isFocussed && isForeground;
  const [cameraPosition, setCameraPosition] = useState<'front' | 'back'>(_for);
  const [enableHdr, setEnableHdr] = useState(false);
  const [flash, setFlash] = useState<'off' | 'on'>('off');
  const [enableNightMode, setEnableNightMode] = useState(false);
  let device = useCameraDevice(cameraPosition);
  const [targetFps, setTargetFps] = useState(60);

  const format = useCameraFormat(device, [
    { fps: targetFps },
    { videoAspectRatio: 10 },
    { videoResolution: 'max' },
    { photoAspectRatio: 10 },
    { photoResolution: 'max' },
  ]);

  const fps = Math.min(format?.maxFps ?? 1, targetFps);

  //#region Animated Zoom
  // This just maps the zoom factor to a percentage value.
  // so e.g. for [min, neutr., max] values [1, 2, 128] this would result in [0, 0.0081, 1]
  const minZoom = device?.minZoom ?? 1;
  const maxZoom = Math.min(device?.maxZoom ?? 1, 10);
  const cameraAnimatedProps = useAnimatedProps(() => {
    const z = Math.max(Math.min(zoom.value, maxZoom), minZoom);
    return {
      zoom: z,
    };
  }, [maxZoom, minZoom, zoom]);
  //#endregion
  // Camera callbacks
  const onError = useCallback((error: CameraRuntimeError) => {
    console.error(error);
  }, []);
  const onInitialized = useCallback(() => {
    console.log('Camera initialized!');
    setIsCameraInitialized(true);
  }, []);

  const onMediaCaptured = useCallback(async () => {
    const photo = await camera?.current?.takePhoto({
      qualityPrioritization: 'speed',
      flash: flash,
      enableAutoRedEyeReduction: true,
      enableShutterSound: false,
    });
    console.log('photo', photo);
    if (photo?.path) {
      confirm('file://' + photo?.path);
    }
  }, []);
  const confirm = image => {
    if (onConfirm) {
      onConfirm(image);
      navigate('WeeklyChRoot', {
        screen: 'WeeklyChScreen',
        params: {
          onlyBodyWeight: false,
        },
      });
    }
  };
  const onFlipCameraPressed = useCallback(() => {
    setCameraPosition(p => (p === 'back' ? 'front' : 'back'));
  }, []);
  const onFlashPressed = useCallback(() => {
    setFlash(f => (f === 'off' ? 'on' : 'off'));
  }, []);
  //#endregion

  //#region Tap Gesture
  const onDoubleTap = useCallback(() => {
    onFlipCameraPressed();
  }, [onFlipCameraPressed]);
  //#endregion

  //#region Effects
  const neutralZoom = device?.neutralZoom ?? 1;
  useEffect(() => {
    // Run everytime the neutralZoomScaled value changes. (reset zoom when device changes)
    zoom.value = neutralZoom;
  }, [neutralZoom, zoom]);

  //#endregion

  //#region Pinch to Zoom Gesture
  // The gesture handler maps the linear pinch gesture (0 - 1) to an exponential curve since a camera's zoom
  // function does not appear linear to the user. (aka zoom 0.1 -> 0.2 does not look equal in difference as 0.8 -> 0.9)
  const onPinchGesture = useAnimatedGestureHandler<
    PinchGestureHandlerGestureEvent,
    { startZoom?: number }
  >({
    onStart: (_, context) => {
      context.startZoom = zoom.value;
    },
    onActive: (event, context) => {
      // we're trying to map the scale gesture to a linear zoom here
      const startZoom = context.startZoom ?? 0;
      const scale = interpolate(
        event.scale,
        [1 - 1 / SCALE_FULL_ZOOM, 1, SCALE_FULL_ZOOM],
        [-1, 0, 1],
        Extrapolate.CLAMP,
      );
      zoom.value = interpolate(
        scale,
        [-1, 0, 1],
        [minZoom, startZoom, maxZoom],
        Extrapolate.CLAMP,
      );
    },
  });
  //#endregion

  useEffect(() => {
    const f =
      format != null
        ? `(${format.photoWidth}x${format.photoHeight} photo / ${format.videoWidth}x${format.videoHeight}@${format.maxFps} video @ ${fps}fps)`
        : undefined;
    console.log(`Camera: ${device?.name} | Format: ${f}`);
  }, [device?.name, format, fps]);
  React.useEffect(() => {
    onInitialized();
    setCameraPosition(_for);
  }, []);
  return (
    <View style={styles.container}>
      {device != null && (
        <PinchGestureHandler onGestureEvent={onPinchGesture} enabled={isActive}>
          <Reanimated.View style={StyleSheet.absoluteFill}>
            <TapGestureHandler onEnded={onDoubleTap} numberOfTaps={2}>
              <ReanimatedCamera
                ref={camera}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                }}
                device={device}
                format={format}
                fps={fps}
                hdr={enableHdr}
                lowLightBoost={device.supportsLowLightBoost && enableNightMode}
                isActive={isActive}
                onInitialized={onInitialized}
                onError={onError}
                enableZoomGesture={false}
                animatedProps={cameraAnimatedProps}
                enableFpsGraph={true}
                orientation="portrait"
                photo={true}
                resizeMode="contain"
                // frameProcessor={frameProcessor}
              />
            </TapGestureHandler>
          </Reanimated.View>
        </PinchGestureHandler>
      )}
      <View style={styles.container}>
        <View style={styles.insideContainer}>
          <TouchableHighlight style={styles.btnBox} onPress={() => goBack()}>
            <SimpleLineIcons name="arrow-left" color={Colors.WHITE} size={15} />
          </TouchableHighlight>
          <TouchableHighlight style={styles.btnBox} onPress={onFlashPressed}>
            <IonIcon
              name={flash === 'on' ? 'flash' : 'flash-off'}
              color="white"
              size={24}
            />
          </TouchableHighlight>
        </View>
        <View style={styles.imageContainer}>
          <Image
            style={styles.totalScreen}
            resizeMode="contain"
            source={cameraPosition == 'back' ? backOverlay : frontOverlay}
          ></Image>
        </View>
      </View>
      <View style={styles.captureContainer}>
        <View style={styles.presscaptureView}></View>
        <TouchableHighlight
          onPress={isCameraInitialized && isActive && onMediaCaptured}
          style={styles.captureBtn}
          underlayColor={'grey'}
        >
          <View style={styles.viewBox}></View>
        </TouchableHighlight>
        <TouchableHighlight onPress={onFlipCameraPressed} style={styles.btnBox}>
          <CameraSwitchSvg />
        </TouchableHighlight>
      </View>
    </View>
  );
};
export default CameraScreen;
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  captureButton: {
    position: 'absolute',
    alignSelf: 'center',
    bottom: verticalScale(space_8),
  },
  button: {
    marginBottom: verticalScale(space_16),
    width: scale(space_40),
    height: scale(space_40),
    borderRadius: 40 / 2,
    backgroundColor: 'rgba(140, 140, 140, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  rightButtonRow: {
    position: 'absolute',
    right: scale(space_20),
    top: verticalScale(space_8),
  },
  insideContainer: {
    height: verticalScale(100),
    width: '100%',
    backgroundColor: Colors.BLACK,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingBottom: verticalScale(space_8),
    paddingTop: verticalScale(space_32),
    paddingHorizontal: scale(space_32),
  },
  btnBox: {
    width: scale(space_44),
    height: scale(space_44),
    backgroundColor: Colors.GRAY_400,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: verticalScale(space_4),
  },
  imageContainer: {
    width: '100%',
    display: 'flex',
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  totalScreen: {
    height: '100%',
    width: '100%',
  },
  captureContainer: {
    width: '100%',
    backgroundColor: Colors.BLACK,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: scale(space_20),
    paddingVertical: verticalScale(space_20),
  },
  presscaptureView: {
    height: scale(space_52),
    width: scale(space_52),
    borderRadius: 5,
    backgroundColor: Colors.BLACK,
  },
  captureBtn: {
    height: scale(space_60),
    width: scale(space_60),
    borderRadius: 100,
    backgroundColor: Colors.WHITE,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewBox: {
    backgroundColor: Colors.WHITE,
    height: scale(space_52),
    width: scale(space_52),
    borderWidth: 2,
    borderColor: Colors.GRAY_100,
    borderRadius: 100,
  },
});
