import {StyleSheet, Text, View} from 'react-native';
import React, {memo} from 'react';
import {Gstyles} from '~/style/Gstyles';
import {scale, verticalScale} from '~/utils/styles';
import {ModalMain, CustomButton} from '~/components';
import {space_12, space_24, space_8} from '~/constants';

interface Props {
  show: boolean;
  close: () => void;
  deleteItem: () => void;
  isDay: boolean;
}
const DeleteMesocycle: React.FC<Props> = memo(
  ({show, close, deleteItem, isDay}: Props) => {
    return (
      <ModalMain show={show} backgroundClick={close}>
        <View style={styles.mainContainer}>
          <View
            style={{
              paddingHorizontal: scale(space_12),
              paddingVertical: verticalScale(space_12),
            }}>
            <View style={styles.viewText}>
              <Text style={[Gstyles.txt_13_Gray_100, styles.text]}>
                {`Are you sure you want to delete a ${
                  isDay ? 'day' : 'exercise'
                }? You cannot undo this action.`}
              </Text>
            </View>
            <View style={styles.viewBtn}>
              <CustomButton
                type={'small-tertiary'}
                text="Cancel"
                onPress={close}
              />
              <View style={{width: scale(10)}}></View>
              <CustomButton
                type={'small-error'}
                text="Delete"
                onPress={deleteItem}
              />
            </View>
          </View>
        </View>
      </ModalMain>
    );
  },
  (props, nextProps) => {
    return (
      props.show === nextProps.show &&
      props.close === nextProps.close &&
      props.deleteItem === nextProps.deleteItem &&
      props.isDay === nextProps.isDay
    );
  },
);
export default DeleteMesocycle;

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
