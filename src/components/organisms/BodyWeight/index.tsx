import React, {memo, useCallback} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {CustomButton, ModalMain} from '~/components';
import {scale, verticalScale} from '~/utils/styles';
import {Gstyles} from '~/style/Gstyles';
import {space_12, space_16, space_20, space_32} from '~/constants';
import {navigate} from '~/navigation/Methods';

// Types
interface BodyWeightProps {
  show: boolean;
  close: () => void;
  txt: string;
  title: string;
}
// Custom Hook for Navigation
const useNavigation = (close: () => void) => {
  const navigateToWeeklyCheckin = useCallback(() => {
    close();
    navigate('WeeklyCheckinStack', {
      screen: 'WeeklyChRoot',
      params: {
        screen: 'WeeklyChScreen',
        params: {
          onlyBodyWeight: true,
        },
      },
    });
  }, [close]);

  return {navigateToWeeklyCheckin};
};

// Props Comparison Function
const propsAreEqual = (
  prevProps: BodyWeightProps,
  nextProps: BodyWeightProps,
): boolean => {
  return (
    prevProps.show === nextProps.show &&
    prevProps.txt === nextProps.txt &&
    prevProps.title === nextProps.title
  );
};

// Main Component
const BodyWeight: React.FC<BodyWeightProps> = memo(
  ({show, close, txt, title}) => {
    const {navigateToWeeklyCheckin} = useNavigation(close);

    return (
      <ModalMain show={show}>
        <View style={styles.modalContainer}>
          <Text style={[Gstyles.header_20_Green_100, styles.modalTitle]}>
            {title}
          </Text>
          <Text style={[Gstyles.txt_16_Gray_100, styles.modalText]}>{txt}</Text>
          <View style={styles.btn}>
            <CustomButton
              type="small-tertiary"
              text="Update weight"
              onPress={navigateToWeeklyCheckin}
            />
            <CustomButton type="small-primary" text="Got it!" onPress={close} />
          </View>
        </View>
      </ModalMain>
    );
  },
);

// Display name for debugging
BodyWeight.displayName = 'BodyWeight';
export default memo(BodyWeight, propsAreEqual);

// Styles
const styles = StyleSheet.create({
  btn: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: verticalScale(space_32),
  },
  modalContainer: {
    paddingHorizontal: scale(space_16),
    paddingTop: verticalScale(space_20),
    paddingBottom: verticalScale(space_12),
  },
  modalTitle: {
    textAlign: 'center',
  },
  modalText: {
    textAlign: 'justify',
    paddingTop: verticalScale(space_12),
  },
});
