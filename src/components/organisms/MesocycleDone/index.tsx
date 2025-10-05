import {StyleSheet, Text, View} from 'react-native';
import React, {memo} from 'react';
import {CustomButton, ModalMain} from '~/components';
import {Gstyles} from '~/style/Gstyles';
import {space_16, space_20, space_28} from '~/constants';
import {scale, verticalScale} from '~/utils/styles';

interface ModalProps {
  show: boolean;
  onPress: any;
}
// Main Modal Component
const MesocycleDone = memo(
  ({show, onPress}: ModalProps) => {
    return (
      <ModalMain show={show}>
        <View style={styles.mainContainer}>
          <Text style={Gstyles.header_20_Green_100}>Well Done!</Text>
          <Text style={[styles.modalText, Gstyles.txt_16_Gray_100]}>
            {'your finished your mesocycle!'}
          </Text>
          <CustomButton type="small-primary" text="ok" onPress={onPress} />
        </View>
      </ModalMain>
    );
  },
  (prevProps: ModalProps, nextProps: ModalProps) => {
    return (
      prevProps.show === nextProps.show &&
      prevProps.onPress === nextProps.onPress
    );
  },
);

// Styles
const styles = StyleSheet.create({
  modalText: {
    textAlign: 'center',
    paddingHorizontal: scale(space_16),
    paddingVertical: verticalScale(space_16),
    paddingBottom: verticalScale(space_28),
  },
  mainContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: verticalScale(space_20),
  },
});

export default MesocycleDone;
