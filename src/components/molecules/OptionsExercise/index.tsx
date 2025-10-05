// src/components/OptionsExercise.tsx

import React, {memo, useState} from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  TouchableWithoutFeedback,
} from 'react-native';
import Modal from 'react-native-modal';
import FastImage from 'react-native-fast-image';
import {Gstyles} from '~/style/Gstyles';
import {Colors} from '~/style';
import {
  AddCircle,
  Garbage,
  MesocycleStatusSvg,
  PencilSvg,
  SkipSetsSvg,
} from '~/assets/icons';
import {scale, verticalScale} from '~/utils/styles';
import {
  space_12,
  space_16,
  space_20,
  space_32,
  space_60,
  space_8,
} from '~/constants';
import {OptionsExerciseProps, BottomBtnProps} from '~/types/startWorkout';

const BottomBtn = memo(({src, title, onPress, marginTop}: BottomBtnProps) => (
  <TouchableOpacity
    style={[
      styles.itemOptions,
      marginTop ? {marginTop: verticalScale(marginTop)} : {},
    ]}
    onPress={onPress}>
    <FastImage
      style={styles.imageStyle}
      resizeMode={FastImage.resizeMode.contain}
      source={src}
    />
    <Text style={[styles.bottomTxt, Gstyles.txt_13_Gray_200]} numberOfLines={2}>
      {title}
    </Text>
  </TouchableOpacity>
));
const OptionsExercise: React.FC<OptionsExerciseProps> = ({
  addExercise,
  dismissWorkout,
  show,
  mesocycleStatus,
  skipWorkout,
}) => {
  const [showItemOptions, setShowItemOptions] = useState(false);
  const [onClick, setOnClick] = useState(false);

  return (
    <View style={styles.mainContainer}>
      <Modal
        isVisible={showItemOptions && show}
        style={styles.contentOptins}
        backdropOpacity={0}
        animationIn={'bounceIn'}
        animationOut={'bounceOut'}
        animationInTiming={150}
        animationOutTiming={75}
        onBackdropPress={() => setShowItemOptions(false)}>
        <View style={[showItemOptions && Gstyles.shadowL2T1]}>
          <View
            style={[styles.mainContent, showItemOptions && Gstyles.shadowL1T1]}>
            <TouchableOpacity
              style={[styles.itemOptions]}
              onPress={() => {
                setShowItemOptions(false);
                setTimeout(() => {
                  dismissWorkout();
                }, 200);
              }}>
              <Garbage size={'17'} />
              <Text
                style={[styles.bottomTxt, Gstyles.txt_13_Gray_200]}
                numberOfLines={2}>
                Dismiss Workout
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.itemOptions, {marginTop: verticalScale(space_20)}]}
              onPress={() => {
                setShowItemOptions(false);
                setTimeout(() => {
                  addExercise();
                }, 200);
              }}>
              <AddCircle size={'17'} />
              <Text
                style={[styles.bottomTxt, Gstyles.txt_13_Gray_200]}
                numberOfLines={2}>
                Add Exercise
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.itemOptions, {marginTop: verticalScale(space_20)}]}
              onPress={() => {
                setShowItemOptions(false);
                setTimeout(() => {
                  mesocycleStatus();
                }, 200);
              }}>
              <MesocycleStatusSvg />
              <Text
                style={[styles.bottomTxt, Gstyles.txt_13_Gray_200]}
                numberOfLines={2}>
                Mesocycle Status
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.itemOptions, {marginTop: verticalScale(space_20)}]}
              onPress={() => {
                setShowItemOptions(false);
                setTimeout(() => {
                  skipWorkout();
                }, 200);
              }}>
              <SkipSetsSvg />
              <Text
                style={[styles.bottomTxt, Gstyles.txt_13_Gray_200]}
                numberOfLines={2}>
                Skip Workout
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
      <View style={styles.modal}>
        <TouchableWithoutFeedback
          onPressIn={() => setOnClick(true)}
          onPressOut={() => setOnClick(false)}
          onPress={() => {
            setShowItemOptions(true);
          }}>
          <View style={[!onClick && styles.shadowL2T1]}>
            <View
              style={[
                !onClick && styles.shadowL1T1,
                {backgroundColor: Colors.WHITE},
                styles.main,
              ]}>
              <Text style={[Gstyles.txt_16_Gray_100, styles.txt]}>Options</Text>
              <PencilSvg color={true} />
            </View>
          </View>
        </TouchableWithoutFeedback>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    alignItems: 'flex-end',
  },
  mainContent: {
    backgroundColor: Colors.WHITE,
    paddingHorizontal: scale(space_20),
    paddingVertical: verticalScale(space_20),
  },
  modal: {
    bottom: verticalScale(space_32),
    width: '30%',
    position: 'absolute',
    right: scale(space_20),
  },
  contentOptins: {
    position: 'absolute',
    bottom: verticalScale(space_60),
    right: 0,
  },
  main: {
    flexDirection: 'row',
    paddingHorizontal: scale(space_20),
    paddingVertical: verticalScale(space_12),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: space_12,
  },
  itemOptions: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  txt: {
    marginRight: scale(space_8),
  },
  shadowL2T1: {
    shadowColor: Colors.BLACK,
    shadowOffset: {
      width: 0,
      height: 1.5,
    },
    shadowOpacity: 0.24,
    shadowRadius: 1,
    elevation: 2,
    borderRadius: 30,
    backgroundColor: Colors.WHITE,
  },
  shadowL1T1: {
    shadowColor: Colors.BLACK,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.12,
    shadowRadius: 1,
    elevation: 1,
    borderRadius: 30,
    backgroundColor: Colors.WHITE,
  },
  imageStyle: {
    width: scale(space_16),
    height: scale(space_16),
  },
  bottomTxt: {
    marginLeft: scale(space_12),
  },
});

const arePropsEqual = (
  prevProps: OptionsExerciseProps,
  nextProps: OptionsExerciseProps,
): boolean => {
  return (
    prevProps.show === nextProps.show &&
    prevProps.addExercise === nextProps.addExercise &&
    prevProps.dismissWorkout === nextProps.dismissWorkout &&
    prevProps.mesocycleStatus === nextProps.mesocycleStatus
  );
};

BottomBtn.displayName = 'BottomBtn';
OptionsExercise.displayName = 'OptionsExercise';

export default memo(OptionsExercise, arePropsEqual);
