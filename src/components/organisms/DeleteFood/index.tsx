import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {Gstyles} from '~/style/Gstyles';
import {scale, verticalScale} from '~/utils/styles';
import {ModalMain, CustomButton} from '~/components';
import {space_12, space_24, space_8} from '~/constants';

interface Props {
  show: boolean;
  close: any;
  delete: any;
  nameFood: string;
}
export default function DeleteFood(props: Props) {
  return (
    <ModalMain show={props.show} backgroundClick={props.close}>
      <View style={styles.mainContainer}>
        <View
          style={{
            paddingHorizontal: scale(space_12),
            paddingVertical: verticalScale(space_12),
          }}>
          <View style={styles.viewText}>
            <View style={Gstyles.flexDirectionRow}>
              <Text style={Gstyles.header_20_Green_100}>{`Delete `}</Text>
              <Text style={[Gstyles.txt_20_Green_100]}>“{props.nameFood}”</Text>
              <Text style={Gstyles.header_20_Green_100}>{` ?`}</Text>
            </View>
            <Text style={[Gstyles.txt_13_Gray_100, styles.text]}>
              This action can not be undone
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
              text="Delete"
              onPress={props.delete}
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
    textAlign: 'justify',
    paddingTop: verticalScale(space_12),
    paddingHorizontal: scale(space_12),
  },

  viewText: {
    marginTop: verticalScale(space_8),
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: verticalScale(space_24),
  },
});
