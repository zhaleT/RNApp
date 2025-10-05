import React, {memo, useCallback, useMemo} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {CustomButton, ModalMain} from '~/components';
import {scale, verticalScale} from '~/utils/styles';
import {Gstyles} from '~/style/Gstyles';
import {space_12, space_16, space_20, space_28, space_32} from '~/constants';

// Types
interface ModalAllowGoogleFitProps {
  show: boolean;
  fetchData: () => void;
  manualInput: () => void;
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
  <Text style={Gstyles.header_20_Green_100}>Google Fit</Text>
));

const ModalDescription = memo(() => (
  <Text style={[Gstyles.txt_16_Gray_100, styles.modalText]}>
    Would you like us to fetch your sleep and steps taken from Google Fit to
    enhance your diet and workout tracking?
  </Text>
));

const ModalButtons = memo(
  ({
    onManualInput,
    onFetchData,
  }: {
    onManualInput: () => void;
    onFetchData: () => void;
  }) => (
    <View style={styles.btn}>
      <CustomButton
        type="small-tertiary"
        text="Manual Input"
        onPress={onManualInput}
      />
      <CustomButton
        type="medium-primary"
        text="Fetch Data"
        onPress={onFetchData}
      />
    </View>
  ),
);

// Main Component
const ModalAllowGoogleFit: React.FC<ModalAllowGoogleFitProps> = ({
  show,
  fetchData,
  manualInput,
}) => {
  const styles = useModalStyles();

  const handleFetchData = useCallback(() => {
    fetchData();
  }, [fetchData]);

  const handleManualInput = useCallback(() => {
    manualInput();
  }, [manualInput]);

  return (
    <ModalMain show={show}>
      <View style={styles.mainContainer}>
        <ModalTitle />
        <ModalDescription />
        <ModalButtons
          onManualInput={handleManualInput}
          onFetchData={handleFetchData}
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
  prevProps: ModalAllowGoogleFitProps,
  nextProps: ModalAllowGoogleFitProps,
): boolean => {
  return (
    prevProps.show === nextProps.show &&
    prevProps.fetchData === nextProps.fetchData &&
    prevProps.manualInput === nextProps.manualInput
  );
};

// Component display names
ModalTitle.displayName = 'ModalTitle';
ModalDescription.displayName = 'ModalDescription';
ModalButtons.displayName = 'ModalButtons';
ModalAllowGoogleFit.displayName = 'ModalAllowGoogleFit';

export default memo(ModalAllowGoogleFit, arePropsEqual);
