import React, { memo, useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { scale, verticalScale } from '~/utils/styles';
import { CustomButton, ModalMain } from '~/components';
import { Gstyles } from '~/style/Gstyles';
import { space_12, space_20 } from '~/constants';

// Constants
const MODAL_CONSTANTS = {
  BUTTON: {
    TYPES: {
      SMALL_TERTIARY: 'small-tertiary',
      SMALL_ERROR: 'small-error',
      SMALL_PRIMARY: 'small-primary',
      MEDIUM_PRIMARY: 'medium-primary',
    },
    SPACING: {
      MEDIUM: 10,
      REGULAR: 24,
    },
    DEFAULT_TEXT: {
      CANCEL: 'Cancel',
      OK: 'OK',
    },
  },
} as const;

// Types
interface ModalContainerProps {
  isVisible: boolean;
  onClose?: () => void;
  onPressOk: () => void;
  onModalHide?: () => void;
  notExistClose?: boolean;
  backgroundColor?: string;
  justify?: boolean;
  header?: string;
  subTitle?: string;
  okTxt?: string;
  cancelTxt?: string;
  danger?: boolean;
  medium?: boolean;
}

// Sub-Components
const ModalHeader = memo(({ header }: { header?: string }) => (
  <Text style={[Gstyles.header_20_Green_100, styles.headerTitle]}>
    {header}
  </Text>
));

const ModalSubTitle = memo(
  ({ subTitle, justify }: { subTitle?: string; justify?: boolean }) => (
    <Text
      style={[
        Gstyles.txt_16_Gray_100,
        styles.subTitle,
        justify && styles.justifyText,
      ]}
    >
      {subTitle}
    </Text>
  ),
);

const ButtonGroup = memo(
  ({
    notExistClose,
    cancelTxt,
    onClose = () => {},
    medium,
    danger,
    okTxt,
    onPressOk,
  }: Pick<
    ModalContainerProps,
    | 'notExistClose'
    | 'cancelTxt'
    | 'onClose'
    | 'medium'
    | 'danger'
    | 'okTxt'
    | 'onPressOk'
  >) => {
    const buttonType = useMemo(() => {
      if (danger) {
        return MODAL_CONSTANTS.BUTTON.TYPES.SMALL_ERROR;
      }
      if (medium) {
        return MODAL_CONSTANTS.BUTTON.TYPES.MEDIUM_PRIMARY;
      }
      return MODAL_CONSTANTS.BUTTON.TYPES.SMALL_PRIMARY;
    }, [danger, medium]);

    const spacerWidth = medium
      ? MODAL_CONSTANTS.BUTTON.SPACING.MEDIUM
      : MODAL_CONSTANTS.BUTTON.SPACING.REGULAR;

    return (
      <View style={styles.btnContainer}>
        {!notExistClose && (
          <CustomButton
            type={MODAL_CONSTANTS.BUTTON.TYPES.SMALL_TERTIARY}
            text={cancelTxt || MODAL_CONSTANTS.BUTTON.DEFAULT_TEXT.CANCEL}
            onPress={onClose}
          />
        )}
        <View style={{ width: scale(spacerWidth) }} />
        <CustomButton
          type={buttonType}
          text={okTxt || MODAL_CONSTANTS.BUTTON.DEFAULT_TEXT.OK}
          onPress={onPressOk}
        />
      </View>
    );
  },
);

// Main Component
const ModalContainerComponent = ({
  isVisible,
  onClose = () => {},
  onPressOk,
  notExistClose = false,
  justify,
  header,
  subTitle,
  okTxt,
  cancelTxt,
  danger,
  medium,
}: ModalContainerProps) => {
  return (
    <ModalMain show={isVisible}>
      <View style={styles.modalContainer}>
        <ModalHeader header={header} />
        <ModalSubTitle subTitle={subTitle} justify={justify} />
        <ButtonGroup
          notExistClose={notExistClose}
          cancelTxt={cancelTxt}
          onClose={onClose}
          medium={medium}
          danger={danger}
          okTxt={okTxt}
          onPressOk={onPressOk}
        />
      </View>
    </ModalMain>
  );
};

// Styles
const styles = StyleSheet.create({
  modalContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: scale(space_20),
    paddingVertical: verticalScale(space_20),
  },
  headerTitle: {
    textAlign: 'center',
  },
  subTitle: {
    textAlign: 'center',
    paddingTop: verticalScale(space_12),
  },
  justifyText: {
    textAlign: 'justify',
  },
  btnContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: verticalScale(space_20),
    paddingHorizontal: scale(space_20),
  },
});

// Props comparison function
const arePropsEqual = (
  prevProps: ModalContainerProps,
  nextProps: ModalContainerProps,
): boolean => {
  const propsToCompare = [
    'isVisible',
    'notExistClose',
    'justify',
    'header',
    'subTitle',
    'okTxt',
    'cancelTxt',
    'danger',
    'medium',
  ] as const;

  return (
    propsToCompare.every(prop => prevProps[prop] === nextProps[prop]) &&
    prevProps.onClose === nextProps.onClose &&
    prevProps.onPressOk === nextProps.onPressOk
  );
};

ModalContainerComponent.displayName = 'ModalContainer';

export default memo(ModalContainerComponent, arePropsEqual);
