import {StyleSheet, Text, View} from 'react-native';
import React, {memo} from 'react';
import {Gstyles} from '~/style/Gstyles';
import {scale, verticalScale} from '~/utils/styles';
import {CustomButton, ModalMain} from '~/components';
import {space_20} from '~/constants';
import {userMesocycleModel} from '~/store/userMesocycle/userMesocycleSlice';

interface Props {
  show: boolean;
  item: userMesocycleModel;
  close: () => void;
  deleteItem: () => void;
}
const RemoveMesocycle: React.FC<Props> = memo(
  props => {
    return (
      <ModalMain show={props.show}>
        <View style={styles.mainContainer}>
          <View style={{height: verticalScale(140)}}>
            <View style={styles.viewTxt}>
              <Text style={[Gstyles.headerGray_100, styles.title1]}>
                Delete “
              </Text>
              <Text style={[Gstyles.headerGray_100, styles.title2]}>
                {props.item.name}
              </Text>
              <Text style={[Gstyles.headerGray_100, styles.title1]}>”?</Text>
            </View>
            <Text style={[Gstyles.txt_14_Gray_100, styles.text]}>
              This action can not be undone. This will permanently delete your
              meso and all of the data associated with it.
            </Text>
          </View>
          <View style={styles.viewBtn}>
            <CustomButton
              type={'small-tertiary'}
              text="Cancel"
              onPress={props.close}
            />
            <CustomButton
              type={'small-error'}
              text="Delete"
              onPress={props.deleteItem}
            />
          </View>
        </View>
      </ModalMain>
    );
  },
  (prevProps, nextProps) =>
    prevProps.show === nextProps.show && prevProps.item === nextProps.item,
);
export default RemoveMesocycle;

const styles = StyleSheet.create({
  viewTxt: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title1: {
    textAlign: 'justify',
    fontWeight: '700',
    paddingVertical: verticalScale(space_20),
  },
  title2: {
    textAlign: 'justify',
    fontWeight: '600',
    paddingVertical: verticalScale(space_20),
  },
  text: {
    textAlign: 'justify',
    fontWeight: '400',
  },
  mainContainer: {
    paddingVertical: verticalScale(space_20),
    paddingHorizontal: scale(space_20),
  },
  viewBtn: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});
