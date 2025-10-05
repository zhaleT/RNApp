import {StyleSheet, Text, View, TouchableOpacity} from 'react-native';
import React, {memo} from 'react';
import {Gstyles} from '~/style/Gstyles';
import {Colors} from '~/style';
import {scale, verticalScale} from '~/utils/styles';
import Modal from 'react-native-modal';
import {space_12, space_16, space_20, space_32} from '~/constants';
import {
  AutofillSvg,
  ClearExerciseSvg,
  SetProgressSvg,
  UpdateStartDaySvg,
} from '~/assets/icons';

interface Props {
  autofillExercises: () => void;
  clearExercises: () => void;
  saveTemplate: () => void;
  updateStartDay: () => void;
  editProgressions: () => void;
  close: () => void;
  show: boolean;
}
interface BtnProps {
  title: string;
  onPress?: () => void;
  marginTop?: number;
  index: number;
}
const BottomBtn = memo(({title, onPress, marginTop, index}: BtnProps) => {
  return (
    <TouchableOpacity
      style={[
        styles.itemOptions,
        marginTop ? {marginTop: verticalScale(marginTop)} : {},
      ]}
      onPress={onPress}>
      {index == 0 ? (
        <AutofillSvg />
      ) : index == 1 ? (
        <ClearExerciseSvg />
      ) : index == 4 ? (
        <SetProgressSvg />
      ) : (
        <UpdateStartDaySvg />
      )}

      <Text style={[Gstyles.txt_13_Gray_200]} numberOfLines={2}>
        {title}
      </Text>
    </TouchableOpacity>
  );
});
const OptionsMesocycle: React.FC<Props> = memo(
  ({
    autofillExercises,
    clearExercises,
    saveTemplate,
    updateStartDay,
    editProgressions,
    close,
    show,
  }: Props) => {
    return (
      <View style={styles.mainContainer}>
        <Modal
          isVisible={show}
          style={styles.contentOptins}
          backdropOpacity={0}
          animationIn={'bounceIn'}
          animationOut={'bounceOut'}
          animationInTiming={150}
          animationOutTiming={75}
          onBackdropPress={() => close()}>
          <View style={[Gstyles.shadowL2T1]}>
            <View style={[styles.mainContent, Gstyles.shadowL1T1]}>
              <BottomBtn
                title="Autofill exercises"
                onPress={() => {
                  setTimeout(() => {
                    autofillExercises();
                  }, 200);
                }}
                index={0}
              />

              <BottomBtn
                title="Clear exercises"
                onPress={() => {
                  setTimeout(() => {
                    clearExercises();
                  }, 200);
                }}
                marginTop={verticalScale(space_20)}
                index={1}
              />
              {/*<View style={{flexDirection:'row'}}>
              <AutofillSvg />
              <BottomBtn
              title="Save as Template"
              onPress={() => {
                setTimeout(() => {
                  saveTemplate();
                }, 200);
              }}
              marginTop={verticalScale(space_20)}
              index={2}
            />
            </View> */}

              <BottomBtn
                title="Update start day"
                onPress={() => {
                  setTimeout(() => {
                    updateStartDay();
                  }, 200);
                }}
                marginTop={verticalScale(space_20)}
                index={3}
              />

              <BottomBtn
                title="Edit set progressions"
                onPress={() => {
                  setTimeout(() => {
                    editProgressions();
                  }, 200);
                }}
                marginTop={verticalScale(space_20)}
                index={4}
              />
            </View>
          </View>
        </Modal>
      </View>
    );
  },
  (props, nextProps) => {
    return (
      props.show === nextProps.show &&
      props.autofillExercises === nextProps.autofillExercises &&
      props.clearExercises === nextProps.clearExercises &&
      props.saveTemplate === nextProps.saveTemplate &&
      props.updateStartDay === nextProps.updateStartDay &&
      props.editProgressions === nextProps.editProgressions &&
      props.close === nextProps.close
    );
  },
);
export default OptionsMesocycle;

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
    left: scale(space_20),
  },
  contentOptins: {
    position: 'absolute',
    bottom: verticalScale(space_32),
    left: 0,
    width: '50%',
    alignItems: 'center',
    justifyContent: 'center',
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
  txt: {},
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
});
