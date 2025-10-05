import {StyleSheet, Text, View} from 'react-native';
import React, {memo} from 'react';
import {CustomButton, ModalMain} from '~/components';
import {scale, verticalScale} from '~/utils/styles';
import {Gstyles} from '~/style/Gstyles';
import {space_12, space_16, space_20, space_32} from '~/constants';

interface ModalInfoProps {
  show: boolean;
  close: () => void;
  txt: string;
  title: string;
}
const MesocycleStatus: React.FC<ModalInfoProps> = memo(
  ({
    show,
    close,
    txt,
    title,
  }: {
    show: boolean;
    close: any;
    txt: string;
    title: string;
  }) => {
    return (
      <ModalMain show={show}>
        <View style={styles.modalContainer}>
          <Text style={[Gstyles.header_20_Green_100, styles.modalTitle]}>
            {title}
          </Text>
          <Text style={[Gstyles.txt_16_Gray_100, styles.modalText]}>{txt}</Text>
          <View style={styles.btn}>
            <CustomButton type="small-primary" text="Got it!" onPress={close} />
          </View>
        </View>
      </ModalMain>
    );
  },
  (prevProps, nextProps) =>
    prevProps.show === nextProps.show &&
    prevProps.txt === nextProps.txt &&
    prevProps.title === nextProps.title &&
    prevProps.close === nextProps.close,
);
export default MesocycleStatus;
const styles = StyleSheet.create({
  btn: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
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
