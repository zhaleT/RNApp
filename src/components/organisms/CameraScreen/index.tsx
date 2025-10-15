import * as React from 'react';
import {
  StyleSheet,
  View,
  TouchableHighlight,
  Image,
  Text,
  ImageBackground,
  Platform,
} from 'react-native';
import { Camera } from 'react-native-vision-camera';
import IonIcon from 'react-native-vector-icons/Ionicons';
import { BlurView } from '@react-native-community/blur';
import { Colors } from '~/style';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import {
  backOverlay,
  frontOverlay,
  sideOverlay,
  space_20,
  space_28,
  space_4,
  space_40,
  space_44,
  space_52,
  space_56,
  space_60,
} from '~/constants';
import { CameraSwitchSvg } from '~/assets/icons';
import { scale, verticalScale, fontFamily } from '~/utils/styles';
import { TwoOption } from '~/components';
import { useCamera } from './hook';
import { memo } from 'react';
import { CameraProps, ViewCameraProps } from '~/types/weeklyCh';

const ViewCamera = memo(
  ({
    device,
    hasPermission,
    isActive,
    counter,
    camera,
    torch,
    onInitialized,
    format,
    frameProcessor,
  }: // frameProcessor,
  ViewCameraProps) => {
    if (device != null && hasPermission && isActive && counter >= 0) {
      return (
        <Camera
          ref={camera}
          style={[StyleSheet.absoluteFill]}
          device={device}
          isActive={isActive}
          torch={torch ? 'on' : 'off'}
          enableZoomGesture={false}
          photo={true}
          onInitialized={() => onInitialized()}
          format={format}
          resizeMode={'contain'}
          frameProcessor={frameProcessor}
        />
      );
    }
  },
);
const StatusBarBlurBackground = memo(() => {
  return (
    <BlurView
      style={[styles.statusBarBackground]}
      blurAmount={25}
      blurType="light"
      reducedTransparencyFallbackColor={'rgba(140, 140, 140, 0.3)'}
    />
  );
});
const ViewTimer = memo(({ counter }: { counter: string }) => {
  return (
    <View style={styles.circle1}>
      <View style={styles.circle}>
        <Text style={styles.textCounter}>{counter}</Text>
      </View>
    </View>
  );
});
const CameraScreen: React.FC<CameraProps> = memo(
  ({
    _for,
    onConfirm,
    images,
    backCamera,
    auto,
    setAuto,
    cameraPosition,
    setCameraPosition,
  }: CameraProps) => {
    const {
      camera,
      isActive,
      counter,
      device,
      onFlipCameraPressed,
      onMediaCaptured,
      hasPermission,
      frameProcessor,
      format,
      onInitialized,
      torch,
      setTorch,
      setIsCameraInitialized,
    } = useCamera({ _for, onConfirm, auto, cameraPosition, setCameraPosition });
    // if (!device || !hasPermission || !isActive) {
    //   return null;
    // }
    return (
      <View style={styles.container}>
        <ViewCamera
          device={device}
          hasPermission={hasPermission}
          isActive={isActive}
          counter={counter}
          camera={camera}
          torch={torch}
          onInitialized={onInitialized}
          format={format}
          frameProcessor={frameProcessor}
        />

        <StatusBarBlurBackground />
        <>
          <View
            style={[
              styles.insideContainer,
              Platform.OS == 'ios'
                ? { height: verticalScale(130) }
                : { height: verticalScale(100) },
            ]}
          >
            <TouchableHighlight
              style={styles.btnBox}
              onPress={() => {
                backCamera();
                setIsCameraInitialized(true);
              }}
            >
              <SimpleLineIcons
                name="arrow-left"
                color={Colors.WHITE}
                size={15}
              />
            </TouchableHighlight>
            <TwoOption
              nameFirst="Auto"
              nameSecond="Manual"
              fontFamilyIn={fontFamily.semibold}
              fontSize={scale(16)}
              widthOptions={140}
              firstValue={auto}
              disable={false}
              onPress={selectIn => {
                setAuto(selectIn);
              }}
              primary={true}
            />
            <TouchableHighlight
              style={styles.btnBox}
              onPress={() => setTorch(!torch)}
            >
              <IonIcon
                name={torch ? 'flash' : 'flash-off'}
                color="white"
                size={24}
              />
            </TouchableHighlight>
          </View>

          <View style={styles.imageContainer}>
            <ImageBackground
              style={styles.totalScreen}
              resizeMode="contain"
              source={
                _for === 'back'
                  ? backOverlay
                  : _for === 'front'
                  ? frontOverlay
                  : sideOverlay
              }
            >
              {auto && counter > 0 && <ViewTimer counter={counter + ''} />}
            </ImageBackground>
          </View>
          <View style={styles.captureContainer}>
            <View
              style={[
                styles.view,
                { flexDirection: 'row' },
                images?.filter((p: string) => p !== '').length > 1 && {
                  paddingLeft: scale(space_28),
                },
              ]}
            >
              {images
                ?.filter((p: string) => p !== '')
                .map((item, index) => {
                  return (
                    <Image
                      key={Math.random() + ''}
                      style={[
                        styles.styleImage,
                        index !== 0 && {
                          left: -scale(space_40 * index),
                          top: verticalScale(space_4 * index),
                        },
                      ]}
                      resizeMode="contain"
                      source={{ uri: item }}
                    />
                  );
                })}
            </View>
            <View style={styles.view}>
              {!auto && (
                <TouchableHighlight
                  onPress={() => onMediaCaptured()}
                  style={styles.captureBtn}
                  underlayColor={'grey'}
                >
                  <View style={styles.viewBox}></View>
                </TouchableHighlight>
              )}
            </View>
            <View style={styles.view}>
              <TouchableHighlight
                onPress={onFlipCameraPressed}
                style={styles.btnBox}
              >
                <CameraSwitchSvg />
              </TouchableHighlight>
            </View>
          </View>
        </>
      </View>
    );
  },
  (props, nextProps) => {
    return (
      props._for === nextProps._for &&
      props.onConfirm === nextProps.onConfirm &&
      props.images === nextProps.images &&
      props.backCamera === nextProps.backCamera &&
      props.auto === nextProps.auto &&
      props.setAuto === nextProps.setAuto &&
      props.cameraPosition === nextProps.cameraPosition &&
      props.setCameraPosition === nextProps.setCameraPosition
    );
  },
);
export default CameraScreen;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  insideContainer: {
    width: '100%',
    backgroundColor: Colors.BLACK,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingBottom: verticalScale(space_20),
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
    alignItems: 'center',
    justifyContent: 'center',
  },
  captureContainer: {
    width: '100%',
    backgroundColor: Colors.BLACK,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 100,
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
  styleImage: {
    height: scale(space_56),
    width: scale(space_56),
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.WHITE,
  },
  statusBarBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  view: {
    width: '33%',
    alignItems: 'center',
    justifyContent: 'center',
    alignContent: 'center',
    height: '100%',
  },
  circle: {
    width: scale(122),
    height: scale(122),
    borderRadius: 61,
    backgroundColor: '#00404073',
    alignItems: 'center',
    justifyContent: 'center',
  },
  circle1: {
    width: scale(150),
    height: scale(150),
    borderRadius: 75,
    borderWidth: 4,
    borderColor: '#557E7C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textCounter: {
    fontFamily: fontFamily.regular,
    fontWeight: '700',
    fontSize: scale(48),
    color: Colors.WHITE,
  },
});
