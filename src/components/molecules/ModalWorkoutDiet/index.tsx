import React, { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { CustomButton, ModalMain } from '~/components';
import { scale, verticalScale } from '~/utils/styles';
import { Gstyles } from '~/style/Gstyles';
import { space_12, space_16, space_20, space_28, space_32 } from '~/constants';

// Types
interface ModalWorkoutDietProps {
  show: boolean;
  workout: () => void;
  workoutDiet: () => void;
}

// Main Component
const ModalWorkoutDiet: React.FC<ModalWorkoutDietProps> = ({
  show,
  workout,
  workoutDiet,
}) => {
  return (
    <ModalMain show={show}>
      <Text style={[Gstyles.txt_16_Gray_100, styles.modalText]}>
        Do you want to do exercise alone or exercise with diet?
      </Text>
      <View style={styles.btn}>
        <CustomButton type="small-tertiary" text="Workout" onPress={workout} />
        <CustomButton
          type="medium-primary"
          text="Workout & Diet"
          onPress={workoutDiet}
        />
      </View>
    </ModalMain>
  );
};

// Default styles
const styles = StyleSheet.create({
  mainContainer: {
    paddingHorizontal: scale(space_16),
    paddingTop: verticalScale(space_20),
    paddingBottom: verticalScale(space_32),
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  btn: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginVertical: verticalScale(space_28),
    width: '100%',
  },
  modalText: {
    textAlign: 'justify',
    paddingTop: verticalScale(space_12),
    paddingHorizontal: scale(space_20),
  },
});

// Props comparison function
const arePropsEqual = (
  prevProps: ModalWorkoutDietProps,
  nextProps: ModalWorkoutDietProps,
): boolean => {
  return (
    prevProps.show === nextProps.show &&
    prevProps.workout === nextProps.workout &&
    prevProps.workoutDiet === nextProps.workoutDiet
  );
};

export default memo(ModalWorkoutDiet, arePropsEqual);
