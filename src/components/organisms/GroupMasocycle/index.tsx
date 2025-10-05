import {StyleSheet, Text, View, TouchableOpacity} from 'react-native';
import React, {memo} from 'react';
import {ModalMain} from '~/components';
import {Colors} from '~/style';
import {groupMasocycle, space_24, space_4, space_8} from '~/constants';
import {Gstyles} from '~/style/Gstyles';
import {scale, verticalScale} from '~/utils/styles';

interface Props {
  addMasocycleGroup: (group: string) => void;
  showMoreMuscle: boolean;
  close: () => void;
}
const GroupMasocycle: React.FC<Props> = memo(
  ({addMasocycleGroup, showMoreMuscle, close}: Props) => {
    return (
      <ModalMain show={showMoreMuscle} backgroundClick={() => close()}>
        <View style={styles.content}>
          <Text style={[Gstyles.header_20_Green_100, styles.txtHeader]}>
            Add muscle group
          </Text>
          {Array.from(Array(4).keys()).map(item => {
            return (
              <View style={styles.conatiner} key={Math.random() + ''}>
                {groupMasocycle.slice(item * 3, (item + 1) * 3).map(item => {
                  return (
                    <TouchableOpacity
                      key={Math.random() + ''}
                      onPress={() => {
                        addMasocycleGroup(item.label);
                      }}
                      style={[styles.viewItem]}>
                      <Text style={[Gstyles.txt_13_Gray_300, styles.txt]}>
                        {item.label}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            );
          })}
        </View>
      </ModalMain>
    );
  },
  (props, nextProps) => {
    return (
      props.showMoreMuscle === nextProps.showMoreMuscle &&
      props.addMasocycleGroup === nextProps.addMasocycleGroup &&
      props.close === nextProps.close
    );
  },
);
export default GroupMasocycle;

const styles = StyleSheet.create({
  conatiner: {
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  content: {
    paddingHorizontal: scale(space_8),
    paddingVertical: verticalScale(space_8),
    marginTop: verticalScale(space_8),
  },
  txt: {
    paddingHorizontal: scale(space_8),
    paddingVertical: verticalScale(space_8),
  },
  txtHeader: {
    marginBottom: verticalScale(space_24),
    paddingLeft: scale(space_4),
  },
  viewItem: {
    paddingHorizontal: scale(space_8),
    paddingVertical: verticalScale(space_8),
    borderRadius: 10,
    backgroundColor: Colors.GRAY_900,
    width: '30%',
    alignItems: 'center',
    marginHorizontal: scale(space_4),
    marginVertical: verticalScale(space_4),
  },
});
