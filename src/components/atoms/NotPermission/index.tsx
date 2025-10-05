import React from 'react';
import {Image, StyleSheet, Text, View} from 'react-native';
import {scale, verticalScale} from '~/utils/styles';
import {CustomButton} from '~/components';
import {
  backOverlay,
  frontOverlay,
  space_24,
  space_32,
  space_8,
} from '~/constants';
import {Gstyles} from '~/style/Gstyles';

function NotPermission({onPress}: {onPress: () => void}) {
  return (
    <View style={{paddingHorizontal: scale(space_32)}}>
      <View style={styles.itemContainer}>
        <Image
          style={styles.imageFB}
          resizeMode="contain"
          source={frontOverlay}
        />
        <View style={{width: 30}}></View>
        <Image
          style={styles.imageFB}
          resizeMode="contain"
          source={backOverlay}
        />
      </View>
      <Text
        style={[
          Gstyles.txt_16_bold_Gray_100,
          styles.cameraAcs,
          {paddingTop: verticalScale(space_32)},
        ]}>
        Allow Sculp to access
      </Text>
      <Text style={[Gstyles.txt_16_bold_Gray_100, styles.cameraAcs]}>
        your camera
      </Text>
      <Text style={[Gstyles.txt_16_Gray_300, styles.subcameraAce]}>
        For you to be able to take a weekly check-in pictures sculp needs
        permission to access your camera.
      </Text>
      <View style={styles.accessBtn}>
        <CustomButton
          type={'small-primary'}
          text="Give Access"
          onPress={onPress}
        />
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  itemContainer: {
    paddingTop: verticalScale(space_24),
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: verticalScale(space_32),
    flexDirection: 'row',
  },
  imageFB: {
    height: verticalScale(155),
    width: scale(100),
  },
  cameraAcs: {
    textAlign: 'center',
  },
  subcameraAce: {
    paddingTop: verticalScale(space_8),
    textAlign: 'center',
  },
  accessBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: verticalScale(space_24),
  },
});

export default React.memo(NotPermission);
