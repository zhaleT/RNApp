import React from 'react';
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import {space_20, space_4, space_48, space_60, space_8} from '~/constants';
import {Colors} from '~/style';
import {Gstyles} from '~/style/Gstyles';
import {scale, verticalScale} from '~/utils/styles';

export default function index(props) {
  const {
    title,
    increase,
    decrease,
    updateFirst,
    updateSecond,
    firstValue,
    secondValue,
    endEdit,
  } = props;
  const {doubleInput} = props;
  return (
    <View>
      <Text style={[Gstyles.txt_16_Gray_100, styles.timerTitle]}>{title}</Text>
      <View style={[styles.SideBySide, {paddingHorizontal: scale(space_48)}]}>
        <TouchableOpacity
          style={{
            paddingHorizontal: scale(space_20),
            paddingVertical: verticalScale(space_20),
            alignSelf: 'center',
          }}
          onPress={decrease}>
          <Text style={[styles.timerIconTextSize, {color: Colors.RED_700}]}>
            {'-'}
          </Text>
        </TouchableOpacity>
        <View style={[styles.SideBySideTxt, {width: scale(space_60)}]}>
          <TextInput
            keyboardType={'numeric'}
            maxLength={2}
            style={[Gstyles.txt_20_Gray_100, styles.timerUserInput]}
            value={firstValue}
            onChangeText={txt => updateFirst(txt)}
            onEndEditing={endEdit}
            selectionColor={Colors.GREEN_100}
            returnKeyType="done"
          />
          {title != 'Sets' && <Text style={Gstyles.txt_20_Gray_100}>:</Text>}
          {doubleInput && (
            <TextInput
              keyboardType={'numeric'}
              maxLength={2}
              style={[Gstyles.txt_20_Gray_100, styles.timerUserInput]}
              value={secondValue}
              onChangeText={txt => updateSecond(txt)}
              onEndEditing={endEdit}
              selectionColor={Colors.GREEN_100}
              returnKeyType="done"
            />
          )}
        </View>
        <TouchableOpacity
          style={{
            paddingHorizontal: scale(space_20),
            paddingVertical: verticalScale(space_20),
          }}
          onPress={increase}>
          <Text style={[Gstyles.txt_20_Green_600, styles.timerIconTextSize]}>
            {'+'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  timerTitle: {
    textAlign: 'center',
    marginBottom: verticalScale(space_8),
    width: '100%',
  },
  SideBySide: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
    alignContent: 'center',
    alignItems: 'center',
  },
  timerIconTextSize: {
    marginHorizontal: scale(space_4),
  },
  SideBySideTxt: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignContent: 'center',
    alignItems: 'center',
  },
  timerUserInput: {
    textAlign: 'center',
  },
});
