import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {Colors} from '~/style';
import {Gstyles} from '~/style/Gstyles';
import {scale, verticalScale} from '~/utils/styles';
import {space_12, space_20, space_4} from '~/constants';

export default function CustomInfo({
  title,
  desc,
}: {
  title: string;
  desc: string;
}) {
  return (
    <View style={styles.main}>
      <View style={styles.content}>
        <View style={styles.view}>
          <Text style={[Gstyles.txt_14_Gray_300, {textAlign: 'center'}]}>
            {title}
          </Text>
        </View>
        <Text style={[Gstyles.txt_16_Gray_100, {textAlign: 'left'}]}>
          {desc}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  main: {
    marginBottom: verticalScale(space_20),
  },
  content: {
    borderWidth: 1,
    borderColor: Colors.BLACK,
    borderRadius: 7,
    paddingHorizontal: scale(space_12),
    paddingVertical: verticalScale(space_12),
  },
  header: {
    backgroundColor: Colors.WHITE,
    alignItems: 'center',
    justifyContent: 'center',
    top: -verticalScale(space_12),
    zIndex: 99,
    position: 'absolute',
    left: scale(space_12),
    paddingHorizontal: scale(space_4),
  },
  view: {
    backgroundColor: Colors.WHITE,
    alignItems: 'center',
    justifyContent: 'center',
    top: -10,
    zIndex: 99,
    position: 'absolute',
    left: 10,
    paddingHorizontal: 3,
  },
});
