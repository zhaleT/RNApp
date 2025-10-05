import {StyleSheet, Text, View} from 'react-native';
import React, {memo} from 'react';
import {CustomButton, ModalMain} from '~/components';
import {Gstyles} from '~/style/Gstyles';
import {space_20, space_32, space_8} from '~/constants';
import {scale, verticalScale} from '~/utils/styles';
import {useDismissWorkout} from '~/hooks/useStartWrokout';

interface DismissWorkoutProps {
  show: boolean;
  itemId: string;
  close: () => void;
}
const DismissWorkout: React.FC<DismissWorkoutProps> = memo(
  (props: DismissWorkoutProps) => {
    const {dismissEx} = useDismissWorkout(props.itemId, props.close);
    return (
      <ModalMain show={props.show}>
        <View style={styles.mainContainer}>
          <Text style={Gstyles.header_20_Green_100}>Dismiss Workout?</Text>
          <Text style={[styles.modalText, Gstyles.txt_16_Gray_100]}>
            All of the sets that you have logged will be deleted and there is no
            way to get them back!
          </Text>
          <View style={styles.viewBtn}>
            <CustomButton
              type="small-tertiary"
              text={'Cancel'}
              onPress={() => props.close()}
            />
            <CustomButton
              type="small-error"
              text="Confirm"
              onPress={() => dismissEx()}
            />
          </View>
        </View>
      </ModalMain>
    );
  },
);
export default DismissWorkout;
const styles = StyleSheet.create({
  modalText: {
    textAlign: 'center',
    paddingTop: verticalScale(space_20),
    paddingBottom: verticalScale(space_32),
  },
  mainContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: verticalScale(space_20),
    paddingHorizontal: scale(space_8),
  },
  viewBtn: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
});
