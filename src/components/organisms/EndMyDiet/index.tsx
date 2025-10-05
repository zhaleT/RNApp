import {StyleSheet, Text, View} from 'react-native';
import React, {memo} from 'react';
import {Gstyles} from '~/style/Gstyles';
import {scale, verticalScale} from '~/utils/styles';
import {CustomButton, ModalMain} from '~/components';
import {navigate} from '~/navigation/Methods';
import {space_12, space_20, space_24} from '~/constants';
interface Props {
  show: boolean;
  close: any;
}
const EndMyDiet: React.FC<Props> = memo(props => {
  const goOnBoarding = React.useCallback(() => {
    navigate('DietStack', {
      screen: 'OnBoardingScreenStep1',
      params: {
        endDiet: true,
        showBack: true,
      },
    });
    props.close();
  }, [props]);
  const goHome = React.useCallback(() => {
    navigate('HomeStack', {
      screen: 'HomeRoot',
      params: {
        screen: 'HomeScreen',
      },
    });
    props.close();
  }, [props]);
  return (
    <ModalMain show={props.show} backgroundClick={props.close}>
      <View style={styles.mainContainer}>
        <Text style={[Gstyles.header_20_Green_100, styles.text]}>
          End my diet
        </Text>
        <Text
          style={[
            Gstyles.txt_13_Gray_100,
            styles.text,
            {marginTop: verticalScale(space_12)},
          ]}>
          Would you like to start a new diet?
        </Text>
        <View>
          <View style={styles.viewBtn}>
            <CustomButton
              type={'small-secondary'}
              text="No"
              onPress={() => goHome()}
            />
            <View style={{width: scale(10)}}></View>
            <CustomButton
              type={'small-primary'}
              text="Yes"
              onPress={() => goOnBoarding()}
            />
          </View>
        </View>
      </View>
    </ModalMain>
  );
});
export default EndMyDiet;

const styles = StyleSheet.create({
  text: {
    textAlign: 'center',
  },
  mainContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: scale(space_20),
    paddingVertical: verticalScale(space_20),
  },
  viewBtn: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: verticalScale(space_24),
    width: '100%',
    alignItems: 'center',
  },
});
