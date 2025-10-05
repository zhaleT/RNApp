import React, {memo, useContext} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {Gstyles} from '~/style/Gstyles';
import {ModalMain, CustomButton} from '~/components';
import {space_16, space_20, space_4, space_8} from '~/constants';
import {scale, verticalScale} from '~/utils/styles';

// Types
interface ModalContainerBlurProps {
  show: boolean;
  close: () => void;
  title: string;
  txt: string;
}

// Components
const ModalHeader = memo(({title}: {title: string}) => {
  return (
    <Text style={[Gstyles.header_20_Green_100, styles.textHeader]}>
      {title}
    </Text>
  );
});

const ModalBody = memo(({txt}: {txt: string}) => {
  return (
    <View>
      <Text style={[Gstyles.txt_13_Gray_300, styles.text]}>{txt}</Text>
    </View>
  );
});

const ModalFooter = memo(({close}: {close: () => void}) => {
  return (
    <View style={styles.btn}>
      <CustomButton type="small-primary" text="Got it!" onPress={close} />
    </View>
  );
});

// Main Component
const ModalContainerBlur: React.FC<ModalContainerBlurProps> = memo(
  ({show, close, title, txt}) => {
    return (
      <ModalMain show={show}>
        <View style={styles.mainContainer}>
          <View style={styles.content}>
            <ModalHeader title={title} />
            <ModalBody txt={txt} />
            <ModalFooter close={close} />
          </View>
        </View>
      </ModalMain>
    );
  },
  arePropsEqual,
);

// Props comparison function
function arePropsEqual(
  prevProps: ModalContainerBlurProps,
  nextProps: ModalContainerBlurProps,
): boolean {
  return (
    prevProps.show === nextProps.show &&
    prevProps.title === nextProps.title &&
    prevProps.txt === nextProps.txt
  );
}

// Styles
const styles = StyleSheet.create({
  mainContainer: {
    alignItems: 'flex-start',
    justifyContent: 'center',
    marginBottom: verticalScale(space_20),
    paddingHorizontal: scale(space_16),
    paddingVertical: verticalScale(space_16),
    flexDirection: 'row',
  },
  icon: {
    paddingTop: verticalScale(space_20),
  },
  content: {
    flexDirection: 'column',
    marginTop: verticalScale(space_4),
  },
  textHeader: {
    textAlign: 'justify',
    paddingHorizontal: scale(space_8),
    paddingVertical: verticalScale(space_8),
  },
  text: {
    textAlign: 'justify',
    paddingTop: verticalScale(space_4),
    paddingHorizontal: scale(space_8),
  },
  btn: {
    width: '100%',
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
  },
});

// Display names for debugging
ModalHeader.displayName = 'ModalHeader';
ModalBody.displayName = 'ModalBody';
ModalFooter.displayName = 'ModalFooter';
ModalContainerBlur.displayName = 'ModalContainerBlur';

export default ModalContainerBlur;
