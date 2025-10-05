import React, {memo} from 'react';
import {Text, StyleSheet, View} from 'react-native';
import {WarningSvg} from '~/assets/icons';
import CustomButton from '~/components/atoms/CustomButton';
import {space_20, space_32} from '~/constants';
import {Gstyles} from '~/style/Gstyles';
import {scale, verticalScale} from '~/utils/styles';

const S1Weekly: React.FC<{onPress: () => void}> = memo(
  ({onPress}: {onPress: () => void}) => {
    return (
      <View style={[styles.followBox]}>
        <View style={[styles.followStartText]}>
          <View style={styles.main}>
            <WarningSvg />
            <Text style={[Gstyles.txt_16_Gray_100]}>
              Follow the instructions exactly!
            </Text>
            <WarningSvg />
          </View>
          <Text style={Gstyles.txt_16_Gray_100}>
            The consistently will prevent having random variables for a more
            accurate progress update.
          </Text>
        </View>
        <View style={styles.footerStyle}>
          <CustomButton
            type="small-attention"
            text={'Start'}
            onPress={onPress}
          />
        </View>
      </View>
    );
  },
  (prevProps, nextProps) => {
    return prevProps.onPress === nextProps.onPress;
  },
);
export default React.memo(S1Weekly);

const styles = StyleSheet.create({
  followBox: {
    alignItems: 'center',
    paddingTop: verticalScale(200),
    flex: 1,
  },
  followStartText: {
    paddingHorizontal: scale(space_32),
    alignItems: 'center',
  },
  footerStyle: {
    bottom: verticalScale(space_32),
    position: 'absolute',
    right: scale(space_20),
  },
  main: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
