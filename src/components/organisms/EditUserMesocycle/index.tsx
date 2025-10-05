import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {memo} from 'react';
import {Colors} from '~/style';
import {ContainerModalMain, ModalMain} from '~/components';
import {scale, verticalScale} from '~/utils/styles';
import {PencilSvg, TaskListSvg} from '~/assets/icons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {Gstyles} from '~/style/Gstyles';
import {space_12, space_16, space_4, space_44, space_8} from '~/constants';
import {userMesocycleModel} from '~/store/userMesocycle/userMesocycleSlice';
import EvilIcons from 'react-native-vector-icons/EvilIcons';

interface Props {
  show: boolean;
  item: userMesocycleModel;
  onPressEdit: () => void;
  onPressRemove: () => void;
  onPressAddNotes: () => void;
  onPressPreview: () => void;
  close: () => void;
  onPressShareMeso: () => void;
}
const EditUserMesocycle: React.FC<Props> = memo(
  props => {
    return (
      <ModalMain
        show={props.show}
        backgroundClick={() => props.close()}
        children2={
          <View style={[styles.mainChild2]}>
            <ContainerModalMain>
              <View style={styles.container}>
                <TouchableOpacity
                  style={styles.content}
                  onPress={() => props.onPressPreview()}>
                  <Text style={[Gstyles.txt_13_Gray_300, styles.text]}>
                    Preview
                  </Text>
                  <MaterialIcons
                    name="preview"
                    size={20}
                    color={Colors.GREEN_200}
                  />
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.content]}
                  onPress={() => props.onPressEdit()}>
                  <Text style={[Gstyles.txt_13_Gray_300, styles.text]}>
                    Edit Name
                  </Text>
                  <PencilSvg color={true} />
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.content]}
                  onPress={() => props.onPressAddNotes()}>
                  <Text style={[Gstyles.txt_13_Gray_300, styles.text]}>
                    Add Notes
                  </Text>
                  <TaskListSvg size="20" />
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.content]}
                  onPress={() => props.onPressShareMeso()}>
                  <Text style={[Gstyles.txt_13_Gray_300, styles.text]}>
                    Share Meso
                  </Text>
                  <EvilIcons
                    name="share-apple"
                    size={26}
                    color={Colors.GREEN_100}
                    style={{left: 4}}
                  />
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.content}
                  onPress={() => props.onPressRemove()}>
                  <Text
                    style={[
                      Gstyles.txt_13_bold_Red,
                      styles.modalTextRemove,
                      styles.text,
                    ]}>
                    Remove
                  </Text>
                  <MaterialIcons
                    name="highlight-remove"
                    size={20}
                    color={Colors.RED_500}
                  />
                </TouchableOpacity>
              </View>
            </ContainerModalMain>
          </View>
        }>
        <View
          style={{
            paddingHorizontal: scale(space_16),
            paddingVertical: verticalScale(space_16),
          }}>
          <Text style={[Gstyles.txt_13_Green_100]}>{props.item.name}</Text>
          <Text style={[Gstyles.txt_12_Blue_100, styles.subTitle]}>
            {`${props.item.weekReload} Weeks- ${props.item.training} days / Week`}
          </Text>
          {props.item.notes && (
            <View style={styles.viewNotes}>
              <Text style={[Gstyles.txt_10_Gray_100]}>Notes: </Text>
              <Text style={[Gstyles.txt_8_Purple_200]}>{props.item.notes}</Text>
            </View>
          )}
        </View>
      </ModalMain>
    );
  },
  (prevProps, nextProps) =>
    prevProps.show === nextProps.show &&
    prevProps.item === nextProps.item &&
    prevProps.onPressEdit === nextProps.onPressEdit &&
    prevProps.onPressRemove === nextProps.onPressRemove &&
    prevProps.onPressAddNotes === nextProps.onPressAddNotes &&
    prevProps.onPressPreview === nextProps.onPressPreview &&
    prevProps.close === nextProps.close,
);
export default EditUserMesocycle;

const styles = StyleSheet.create({
  mainChild2: {
    alignItems: 'flex-end',
    justifyContent: 'center',
    marginTop: verticalScale(space_8),
  },
  modalTextRemove: {
    textAlign: 'justify',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: scale(space_4),
  },
  container: {
    justifyContent: 'center',
    paddingHorizontal: scale(space_12),
    paddingVertical: verticalScale(space_12),
    width: '100%',
    zIndex: 1,
  },
  subTitle: {
    flexDirection: 'row',
    marginTop: verticalScale(space_4),
    alignItems: 'center',
  },
  viewNotes: {
    flexDirection: 'row',
    marginTop: verticalScale(space_4),
  },
  buttom: {
    justifyContent: 'flex-start',
  },
  text: {
    marginRight: scale(space_44),
  },
});
