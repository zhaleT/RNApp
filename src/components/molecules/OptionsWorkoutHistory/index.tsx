import {StyleSheet, Text, View, TouchableOpacity} from 'react-native';
import React, {memo, useState} from 'react';
import {Gstyles} from '~/style/Gstyles';
import {Colors} from '~/style';
import {CheckBoxNoSvg, CheckBoxSvg, SortSvg} from '~/assets/icons';
import {scale, verticalScale} from '~/utils/styles';
import Modal from 'react-native-modal';
import {space_12, space_20, space_32, space_52, space_8} from '~/constants';
import ContainerCardMain from '~/components/atoms/ContainerCardMain';
import {
  OptionsWorkoutBottomProps,
  OptionsWorkoutProps,
} from '~/types/workoutHistory';

const BottomBtn = memo(
  ({id, title, marginTop, onPress, selectItems}: OptionsWorkoutBottomProps) => {
    return (
      <TouchableOpacity
        style={[
          styles.itemOptions,
          marginTop ? {marginTop: verticalScale(marginTop)} : {},
        ]}
        onPress={() => {
          onPress(id);
        }}>
        <Text style={[Gstyles.txt_13_Gray_200]} numberOfLines={2}>
          {title}
        </Text>
        {selectItems.find(p => p === id) ? <CheckBoxSvg /> : <CheckBoxNoSvg />}
      </TouchableOpacity>
    );
  },
);
const OptionsWorkoutHistory: React.FC<OptionsWorkoutProps> = memo(
  ({changeItems, selectItems}: OptionsWorkoutProps) => {
    const [showItemOptions, setShowItemOptions] = useState(false);
    const onPress = React.useCallback(
      (id: number) => {
        if (selectItems.find(p => p === id)) {
          changeItems(selectItems.filter(p => p !== id));
        } else {
          changeItems([...selectItems, id]);
        }
        setShowItemOptions(false);
      },
      [changeItems, selectItems],
    );

    return (
      <View style={styles.mainContainer}>
        <Modal
          isVisible={showItemOptions}
          style={styles.contentOptins}
          backdropOpacity={0}
          animationIn={'bounceIn'}
          animationOut={'bounceOut'}
          animationInTiming={150}
          animationOutTiming={75}
          onBackdropPress={() => setShowItemOptions(false)}>
          <View style={[showItemOptions && Gstyles.shadowL2T1]}>
            <View
              style={[
                styles.mainContent,
                showItemOptions && Gstyles.shadowL1T1,
              ]}>
              <BottomBtn
                id={1}
                title="Workout"
                onPress={onPress}
                selectItems={selectItems}
              />
              <BottomBtn
                id={2}
                title="Cardio"
                marginTop={verticalScale(space_20)}
                onPress={onPress}
                selectItems={selectItems}
              />
            </View>
          </View>
        </Modal>
        <View style={styles.modal}>
          <ContainerCardMain onPress={() => setShowItemOptions(true)}>
            <View style={styles.viewSVG}>
              <SortSvg size={'20'} />
            </View>
          </ContainerCardMain>
        </View>
      </View>
    );
  },
  (prevProps, nextProps) => {
    return (
      prevProps.changeItems === nextProps.changeItems &&
      prevProps.selectItems === nextProps.selectItems
    );
  },
);
export default OptionsWorkoutHistory;
const styles = StyleSheet.create({
  mainContainer: {
    alignItems: 'flex-end',
  },
  mainContent: {
    backgroundColor: Colors.WHITE,
    // paddingHorizontal: scale(space_20),
    paddingVertical: verticalScale(space_20),
    alignItems: 'center',
    justifyContent: 'center',
  },
  modal: {
    bottom: verticalScale(space_32),
    // width: '30%',
    position: 'absolute',
    right: scale(space_20),
  },
  contentOptins: {
    position: 'absolute',
    bottom: verticalScale(space_52),
    right: 0,
    width: '30%',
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

  viewSVG: {
    paddingHorizontal: scale(space_12),
    paddingVertical: verticalScale(space_8),
  },
  itemOptions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '80%',
  },
});
