import * as React from 'react';
import {useCallback, useState} from 'react';
import {StyleSheet, View, AppState, AppStateStatus} from 'react-native';
import {
  Code,
  useCameraDevice,
  useCodeScanner,
  Camera,
  useCameraPermission,
} from 'react-native-vision-camera';
import IonIcon from 'react-native-vector-icons/Ionicons';
// import type {Routes} from './Routes';
import {useIsFocused} from '@react-navigation/core';
import {BlurView} from '@react-native-community/blur';
import {Colors} from '~/style';
import {scale, verticalScale} from '~/utils/styles';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import {space_20, space_28} from '~/constants';

interface Props {
  AddUPC: (UPCNumber: string, isCamera: boolean) => void;
  closeCamera: () => void;
}
const CameraScanner: React.FC<Props> = React.memo(props => {
  const [isForeground, setIsForeground] = useState(true);
  const [isScanner, setIsScanner] = useState(false);
  const {hasPermission, requestPermission} = useCameraPermission();

  React.useEffect(() => {
    if (!hasPermission) {
      requestPermission();
    }
    setIsScanner(false);
  }, [hasPermission, requestPermission]);

  React.useEffect(() => {
    const onChange = (state: AppStateStatus): void => {
      setIsForeground(state === 'active');
    };
    const listener = AppState.addEventListener('change', onChange);
    return () => listener.remove();
  }, [setIsForeground]);

  // 1. Use a simple default back camera
  const device = useCameraDevice('back');

  // 2. Only activate Camera when the app is focused and this screen is currently opened
  const isFocused = useIsFocused();
  const isActive = isFocused && isForeground;

  // 3. (Optional) enable a torch setting
  const [torch, setTorch] = useState(true);
  const [code, setCode] = useState<string>();

  // 4. On code scanned, we show an aler to the user
  const onCodeScanned = useCallback(
    (codes: Code[]) => {
      try {
        // if (scanner) return;
        const value = codes[0]?.value;
        if (value == null) {
          return;
        }
        if (isScanner) {
          return;
        }
        setIsScanner(true);
        setCode(value);
      } catch (error) {
        console.log('error', error);
      }
    },
    [isScanner],
  );

  const codeScanner = useCodeScanner({
    codeTypes: ['qr', 'ean-13'],
    onCodeScanned: onCodeScanned,
  });
  const StatusBarBlurBackground = React.useMemo(() => {
    return (
      <BlurView
        style={[styles.statusBarBackground]}
        blurAmount={25}
        blurType="light"
        reducedTransparencyFallbackColor={'rgba(140, 140, 140, 0.3)'}
      />
    );
  }, []);
  const initialOffset = verticalScale(400);
  const initialScale = 1;

  const offset = useSharedValue(initialOffset);
  const scaled = useSharedValue(initialScale);
  const duration = 1000;
  const animatedStyles = useAnimatedStyle(() => ({
    transform: [{translateY: offset.value}],
  }));
  React.useEffect(() => {
    if (isActive && code !== undefined && code != null && code?.length !== 0) {
      props.AddUPC(code, true);
    }

    offset.value = withRepeat(
      withSequence(
        withTiming(-initialOffset, {duration, easing: Easing.cubic}),
        withTiming(0, {duration, easing: Easing.cubic}),
        withTiming(initialOffset, {duration, easing: Easing.cubic}),
      ),
      -1,
      true,
    );

    scaled.value = withRepeat(
      withSequence(
        withTiming(-initialScale / 2, {duration, easing: Easing.bounce}),
        withTiming(0, {duration, easing: Easing.bounce}),
        withTiming(initialScale / 2, {duration, easing: Easing.bounce}),
      ),
      -1,
      true,
    );
  }, [code, initialOffset, isActive, offset, props, scaled]);
  React.useEffect(() => {
    if (device != null && hasPermission && isActive) {
      setTimeout(() => {
        setTorch(false);
      }, 1000);
    }
  }, [device, hasPermission, isActive]);
  const viewCamera = React.useMemo(() => {
    try {
      if (device != null && hasPermission && isActive) {
        return (
          <Camera
            style={StyleSheet.absoluteFill}
            device={device}
            isActive={isActive}
            codeScanner={codeScanner}
            torch={torch ? 'on' : 'off'}
            enableZoomGesture={true}
          />
        );
      }
    } catch (error) {
      console.log('error camera', error);
    }
  }, [device, isActive, codeScanner, torch, hasPermission]);

  return (
    <View style={styles.container}>
      {viewCamera}
      {StatusBarBlurBackground}
      <View style={styles.rightButtonRow}>
        <View style={styles.button}>
          <IonIcon
            name="chevron-back"
            color="white"
            size={35}
            onPress={props.closeCamera}
          />
        </View>

        <View style={styles.button}>
          <IonIcon
            name={torch ? 'flash' : 'flash-off'}
            color="white"
            size={24}
            onPress={() => setTorch(!torch)}
          />
        </View>
      </View>
      <View style={styles.viewAnimated}>
        <Animated.View style={[styles.animagtedViewContent, animatedStyles]} />
        {[...Array(4).keys()].map(item => {
          return (
            <View
              style={
                item === 0
                  ? [styles.viewBottomLeft]
                  : item === 1
                  ? [styles.viewBottomRight]
                  : item === 2
                  ? [styles.viewTopLeft]
                  : [styles.viewTopRight]
              }
            />
          );
        })}
      </View>
    </View>
  );
});
export default CameraScanner;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.BLACK,
  },
  button: {
    marginTop: verticalScale(space_28),
  },
  rightButtonRow: {
    position: 'absolute',
    top: 15,
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    width: '100%',
    paddingHorizontal: scale(space_20),
  },
  animagtedViewContent: {
    borderWidth: 3,
    borderColor: 'white',
    width: '90%',
  },
  statusBarBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  viewTopLeft: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: scale(space_28),
    height: scale(space_28),
    borderLeftColor: Colors.WHITE,
    borderLeftWidth: 4,
    borderTopColor: Colors.WHITE,
    borderTopWidth: 4,
  },
  viewTopRight: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: scale(space_28),
    height: scale(space_28),
    borderRightColor: Colors.WHITE,
    borderRightWidth: 4,
    borderTopColor: Colors.WHITE,
    borderTopWidth: 4,
  },
  viewBottomLeft: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: scale(space_28),
    height: scale(space_28),
    borderLeftColor: Colors.WHITE,
    borderLeftWidth: 4,
    borderBottomColor: Colors.WHITE,
    borderBottomWidth: 4,
  },
  viewBottomRight: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: scale(space_28),
    height: scale(space_28),
    borderRightColor: Colors.WHITE,
    borderRightWidth: 4,
    borderBottomColor: Colors.WHITE,
    borderBottomWidth: 4,
  },
  viewAnimated: {
    width: scale(250),
    height: scale(250),
    alignSelf: 'center',
    overflow: 'hidden',
    top: verticalScale(200),
    alignItems: 'center',
    justifyContent: 'center',
  },
});
