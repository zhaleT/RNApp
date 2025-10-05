import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import Modal from 'react-native-modal';
import {Colors} from '~/style';
import {CustomButton} from '~/components';
import {space_12, space_16, space_20, space_40, space_8} from '~/constants';
import {Gstyles} from '~/style/Gstyles';
import {scale, verticalScale} from '~/utils/styles';

interface Props {
  show: boolean;
  onPress: any;
}

export default function NoConnections(props: Props) {
  return (
    <Modal
      isVisible={props.show}
      style={styles.modal}
      animationIn={'bounceIn'}
      animationOut={'bounceOut'}
      animationInTiming={150}
      animationOutTiming={75}>
      <View style={styles.modalContainer}>
        <Text style={Gstyles.header_20_Green_100}>Connection Error</Text>
        <Text style={[Gstyles.txt_16_Gray_300, styles.modalText]}>
          Oops! Looks like your device is not connected to the Internet.
        </Text>
        <CustomButton
          type="medium-primary"
          text="Try Again"
          onPress={() => props.onPress()}
        />
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modal: {
    justifyContent: 'flex-end',
    margin: 0,
  },
  modalContainer: {
    backgroundColor: Colors.WHITE,
    paddingHorizontal: scale(space_16),
    paddingTop: verticalScale(space_20),
    paddingBottom: verticalScale(space_40),
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalText: {
    marginTop: verticalScale(space_12),
    textAlign: 'center',
    marginBottom: verticalScale(space_8),
  },
});
