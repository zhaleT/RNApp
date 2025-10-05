import React, {memo, useCallback, useMemo} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {CustomButton, ModalMain} from '~/components';
import {scale, verticalScale} from '~/utils/styles';
import {Gstyles} from '~/style/Gstyles';
import {space_12, space_16, space_20, space_28, space_32} from '~/constants';
import {navigate} from '~/navigation/Methods';

// Types
interface ModalAddWeeklychekinProps {
  show: boolean;
  close: () => void;
}

interface StylesProps {
  containerPadding?: number;
  buttonSpacing?: number;
}

const useModalStyles = (props?: StylesProps) => {
  return useMemo(
    () =>
      StyleSheet.create({
        mainContainer: {
          paddingHorizontal: scale(props?.containerPadding ?? space_16),
          paddingTop: verticalScale(space_20),
          paddingBottom: verticalScale(space_32),
          alignItems: 'center',
          justifyContent: 'center',
        },
        btn: {
          flexDirection: 'row',
          justifyContent: 'space-evenly',
          marginTop: verticalScale(props?.buttonSpacing ?? space_28),
          width: '100%',
        },
        modalText: {
          textAlign: 'justify',
          paddingTop: verticalScale(space_12),
        },
      }),
    [props?.containerPadding, props?.buttonSpacing],
  );
};

// Components
const ModalTitle = memo(() => (
  <Text style={Gstyles.header_20_Green_100}>Update Weight</Text>
));

const ModalDescription = memo(() => (
  <Text style={[Gstyles.txt_16_Gray_100, styles.modalText]}>
    You have to do a weight to proceed with your diet
  </Text>
));

const ModalButtons = memo(
  ({onClose, onUpdate}: {onClose: () => void; onUpdate: () => void}) => (
    <View style={styles.btn}>
      <CustomButton type="small-tertiary" text="Dismiss" onPress={onClose} />
      <CustomButton
        type="medium-primary"
        text="Update weight"
        onPress={onUpdate}
      />
    </View>
  ),
);

// Main Component
const ModalAddWeeklychekin: React.FC<ModalAddWeeklychekinProps> = ({
  show,
  close,
}) => {
  const styles = useModalStyles();
  const handleWeightUpdate = useCallback(() => {
    close();
    navigate('WeeklyCheckinStack', {
      screen: 'WeeklyChRoot',
      params: {
        screen: 'WeeklyChScreen',
        params: {
          onlyBodyWeight: false,
        },
      },
    });
  }, [close]);

  return (
    <ModalMain show={show}>
      <View style={styles.mainContainer}>
        <ModalTitle />
        <ModalDescription />
        <ModalButtons onClose={close} onUpdate={handleWeightUpdate} />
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
  },
  btn: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginTop: verticalScale(space_28),
    width: '100%',
  },
  modalText: {
    textAlign: 'justify',
    paddingTop: verticalScale(space_12),
  },
});

// Props comparison function
const arePropsEqual = (
  prevProps: ModalAddWeeklychekinProps,
  nextProps: ModalAddWeeklychekinProps,
): boolean => {
  return prevProps.show === nextProps.show;
};

// Component display names
ModalTitle.displayName = 'ModalTitle';
ModalDescription.displayName = 'ModalDescription';
ModalButtons.displayName = 'ModalButtons';
ModalAddWeeklychekin.displayName = 'ModalAddWeeklychekin';

export default memo(ModalAddWeeklychekin, arePropsEqual);
