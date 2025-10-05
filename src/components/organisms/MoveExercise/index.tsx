import React, {memo, useState, useCallback} from 'react';
import {StyleSheet, Text, View, TouchableOpacity} from 'react-native';
import {CustomButton, ModalMain} from '~/components';
import {Gstyles} from '~/style/Gstyles';
import {CheckBoxSvg, CheckBoxNoSvg} from '~/assets/icons';
import {space_12, space_20} from '~/constants';
import {scale, verticalScale} from '~/utils/styles';

interface MoveExerciseProps {
  show: boolean;
  onPress: (repeat: boolean) => void;
  txtBtn: string;
  close: () => void;
}
// Main Component
const MoveExercise: React.FC<MoveExerciseProps> = memo(
  ({show, onPress, txtBtn, close}) => {
    const [isChecked, setIsChecked] = useState(false);

    const toggleCheck = useCallback(() => {
      setIsChecked(prev => !prev);
    }, []);

    return (
      <ModalMain show={show}>
        <View style={styles.mainContainer}>
          <Text style={[styles.modalTitle, Gstyles.header_20_Green_100]}>
            {`Move exercise ${txtBtn}`}
          </Text>

          <View style={styles.content}>
            <Text style={[Gstyles.txt_16_Gray_100, styles.modalText]}>
              You can move this exercise up by one position
            </Text>
            <TouchableOpacity
              onPress={toggleCheck}
              style={Gstyles.flexDirectionRow}>
              {isChecked ? (
                <CheckBoxSvg size="20" />
              ) : (
                <CheckBoxNoSvg size="20" />
              )}
              <Text style={[Gstyles.txt_16_Gray_100, styles.modalText]}>
                Repeat until the end of this mesocycle
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.viewBtn}>
            <CustomButton type="small-tertiary" text="Cancel" onPress={close} />
            <CustomButton
              type="small-primary"
              text={`Move ${txtBtn}`}
              onPress={() => onPress(isChecked)}
            />
          </View>
        </View>
      </ModalMain>
    );
  },
  arePropsEqual,
);

// Props comparison function
function arePropsEqual(
  prevProps: MoveExerciseProps,
  nextProps: MoveExerciseProps,
): boolean {
  return (
    prevProps.show === nextProps.show && prevProps.txtBtn === nextProps.txtBtn
  );
}

// Styles
const styles = StyleSheet.create({
  modalTitle: {
    paddingBottom: verticalScale(space_20),
  },
  content: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  modalText: {
    textAlign: 'left',
    paddingBottom: verticalScale(space_12),
    paddingHorizontal: scale(space_12),
  },
  mainContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: scale(space_20),
    paddingVertical: verticalScale(space_20),
  },
  viewBtn: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: verticalScale(space_20),
    width: '100%',
  },
});

MoveExercise.displayName = 'MoveExercise';

export default MoveExercise;
