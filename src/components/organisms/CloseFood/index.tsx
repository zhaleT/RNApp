import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {Gstyles} from '~/style/Gstyles';
import {scale, verticalScale} from '~/utils/styles';
import {CustomButton, ModalMain} from '~/components';
import {space_12, space_24, space_8} from '~/constants';

interface Props {
  show: boolean;
  close: any;
  Leave: any;
}
export default function CloseFood(props: Props) {
  return (
    <ModalMain show={props.show} backgroundClick={props.close}>
      <View style={styles.mainContainer}>
        <View
          style={{
            paddingHorizontal: scale(space_12),
            paddingVertical: verticalScale(space_12),
          }}>
          <View style={styles.viewText}>
            <Text style={Gstyles.header_20_Green_100}>leave this page?</Text>
            <Text style={[Gstyles.txt_13_Gray_100, styles.text]}>
              You have added a few items to you meal list, are you sure you
              don’t want to log them?
            </Text>
          </View>
          <View style={styles.viewBtn}>
            <CustomButton
              type={'small-tertiary'}
              text="Cancel"
              onPress={props.close}
            />
            <View style={{width: scale(10)}}></View>
            <CustomButton
              type={'small-error'}
              text="Leave page"
              onPress={props.Leave}
            />
          </View>
        </View>
      </View>
    </ModalMain>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    paddingTop: verticalScale(space_8),
    paddingHorizontal: scale(space_12),
  },
  viewText: {
    marginTop: verticalScale(space_12),
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: verticalScale(space_24),
  },
});
