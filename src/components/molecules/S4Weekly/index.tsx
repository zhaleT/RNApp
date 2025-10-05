import React, {memo, useEffect} from 'react';
import {StyleSheet, View, Image, Platform} from 'react-native';
import {scale, verticalScale} from '~/utils/styles';
import {CustomButton, NotPermission} from '~/components';
import {useCameraPermission} from 'react-native-vision-camera';
import {space_20, space_40} from '~/constants';
import {S4WeeklyProps} from '~/types/weeklyCh';

const S4Weekly: React.FC<S4WeeklyProps> = memo(
  ({isSideImage, imageUrl, submitChekin, setShowCamera}: S4WeeklyProps) => {
    const {hasPermission, requestPermission} = useCameraPermission();

    useEffect(() => {
      if (hasPermission && imageUrl === '') {
        setShowCamera(true);
      }
    }, [hasPermission, imageUrl]);
    const whichCamera = () => {
      if (!hasPermission) {
        requestPermission();
      }
      setShowCamera(true);
    };
    return (
      <View style={[styles.itemMainContainer]}>
        {imageUrl === '' && !hasPermission && (
          <NotPermission onPress={() => whichCamera()} />
        )}
        {imageUrl !== '' && (
          <View>
            <Image style={styles.styleImage} source={{uri: imageUrl}} />
          </View>
        )}

        {imageUrl !== '' && (
          <View
            style={[
              styles.footerStyle,
              Platform.OS === 'ios'
                ? {bottom: verticalScale(space_40)}
                : {bottom: verticalScale(space_20)},
            ]}>
            <View style={styles.main}>
              <CustomButton
                type={'medium-tertiary'}
                text="Retake"
                onPress={() => whichCamera()}
              />
              <View style={{width: scale(space_20)}} />
              <CustomButton
                type={'medium-primary'}
                text={!isSideImage ? 'Next' : 'Submit'}
                onPress={() => submitChekin()}
              />
            </View>
          </View>
        )}
      </View>
    );
  },
  (props, nextProps) => {
    return (
      props.isSideImage === nextProps.isSideImage &&
      props.imageUrl === nextProps.imageUrl &&
      props.submitChekin === nextProps.submitChekin &&
      props.setShowCamera === nextProps.setShowCamera
    );
  },
);
export default S4Weekly;

const styles = StyleSheet.create({
  itemMainContainer: {
    width: '100%',
    flex: 1,
    paddingTop: verticalScale(space_20),
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  styleImage: {
    height: verticalScale(500),
    width: scale(350),
    borderRadius: 10,
  },
  footerStyle: {
    position: 'absolute',
    width: '100%',
    right: scale(space_20),
    alignItems: 'flex-end',
  },
  main: {
    flexDirection: 'row',
    alignContent: 'center',
  },
});
