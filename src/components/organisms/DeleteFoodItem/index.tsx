import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Dimensions,
} from 'react-native';
import React from 'react';
import {ContainerCardMain} from '~/components';
import {space_8} from '~/constants';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {Colors} from '~/style';
import {Gstyles} from '~/style/Gstyles';
import {scale, verticalScale} from '~/utils/styles';

interface Props {
  show: boolean;
  close: any;
  delete: any;
}
const height = Dimensions.get('screen').height;
const width = Dimensions.get('window').width - 30;
export default function DeleteFoodItem(props: Props) {
  return (
    <TouchableOpacity onPress={props.close} style={styles.main}>
      <View style={styles.viewRemove}>
        <View style={styles.container}>
          <ContainerCardMain
            backgroundColor={Colors.WHITE}
            onPress={props.delete}>
            <View style={styles.content}>
              <Text style={Gstyles.txt_13_bold_Red}>Remove</Text>
              <MaterialIcons
                name="highlight-remove"
                size={20}
                color={Colors.RED_500}
              />
            </View>
          </ContainerCardMain>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '50%',
  },
  main: {
    flex: 1,
    width: scale(width),
    height: verticalScale(height),
    position: 'absolute',
    top: 0,
    bottom: 0,
    right: 0,
  },
  viewRemove: {
    width: '100%',
    alignItems: 'flex-end',
    zIndex: 2,
    position: 'absolute',
  },
  content: {
    justifyContent: 'space-between',
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: scale(space_8),
    paddingVertical: verticalScale(space_8),
  },
});
