import {StyleSheet, Text, View} from 'react-native';
import React, {memo} from 'react';
import {CustomButton, ModalMain} from '~/components';
import {space_28, space_8} from '~/constants';
import {Gstyles} from '~/style/Gstyles';
import {verticalScale} from '~/utils/styles';

interface Props {
  show: boolean;
  close: any;
  goAddFoodScreen: any;
  goAddCustomFoodScreen: any;
}
const ModalNotFoundFood: React.FC<Props> = memo(props => {
  return (
    <ModalMain show={props.show} backgroundClick={() => props.close()}>
      <View style={Gstyles.contentCard}>
        <Text style={[Gstyles.header_20_Green_100, styles.modalTitle]}>
          New Food!
        </Text>
        <Text style={[Gstyles.txt_16_Gray_100, styles.modalText]}>
          we don't have this barcode in our database yet. Create a new custom
          food you can use now,or, try a text based search to find an
          alternative.
        </Text>
        <View style={styles.btn}>
          <CustomButton
            type="small-secondary"
            text="Search"
            onPress={() => props.goAddFoodScreen()}
          />
          <CustomButton
            type="small-primary"
            text="Create New"
            onPress={() => props.goAddCustomFoodScreen()}
          />
        </View>
      </View>
    </ModalMain>
  );
});
export default ModalNotFoundFood;

const styles = StyleSheet.create({
  btn: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: verticalScale(space_28),
    width: '100%',
  },
  modalTitle: {
    textAlign: 'center',
  },
  modalText: {
    textAlign: 'justify',
    paddingTop: verticalScale(space_8),
  },
});
