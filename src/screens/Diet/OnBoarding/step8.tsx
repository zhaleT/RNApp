import {StyleSheet, Text, View, TouchableOpacity} from 'react-native';
import React, {memo} from 'react';
import {scale, verticalScale} from '~/utils/styles';
import {
  CustomButton,
  OnboardingDeitActivity,
  ScrollViewBlur,
  HeaderComponent,
  BlurViewHeader,
  ImageBackground,
} from '~/components';
import {Gstyles} from '~/style/Gstyles';
import {space_16, space_20, space_4, space_40} from '~/constants';
import {useOnBoardingStep8} from '~/hooks/useOnBoarding';

const Step8: React.FC<{}> = memo(() => {
  const {
    items,
    submite,
    error,
    deleteItem,
    setBlur,
    lastItemActive,
    onClick,
    checkOK,
    setItems,
    isBlur,
  } = useOnBoardingStep8();
  return (
    <ImageBackground>
      <HeaderComponent
        isBack={true}
        namePage={'Onboarding questions'}
        sideBar={false}
      />
      <ScrollViewBlur setBlur={setBlur} paddinBottom={180}>
        <View style={styles.main}>
          <View style={styles.viewHeader}>
            <Text style={Gstyles.header_20_Green_100}>
              {'What are your activity levels?'}
            </Text>
            <Text style={[Gstyles.txt_10_Gray_100, styles.txtDesc]}>
              Being active daily helps burn more fat. Try to stay active unless
              very tired, aiming for at least 7k steps. You might feel slow and
              want to rest, but keeping active during your diet helps you lose
              more fat!
            </Text>
          </View>
          {items
            .filter(p => !p.isDelete)
            .map(item => {
              return (
                <View key={Math.random() + ''}>
                  <OnboardingDeitActivity
                    submite={(value: string, days: string[], id: number) => {
                      submite({value, days, id});
                    }}
                    item={item}
                    error={error}
                    endScrol={() => {}}
                    deleteItem={deleteItem}
                  />
                </View>
              );
            })}
          {lastItemActive && (
            <TouchableOpacity
              onPress={() => {
                setItems([
                  ...items,
                  {
                    id: items.length > 0 ? items[items.length - 1]?.id + 1 : 0,
                    value: '',
                    days: [],
                    isDelete: false,
                  },
                ]);
              }}
              style={styles.container}>
              <Text style={[Gstyles.txt_13_Green_100, styles.txt]}>
                Add activity
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </ScrollViewBlur>
      <View style={styles.viewBtn}>
        <CustomButton
          styleContainer={[styles.center]}
          type={!checkOK() ? 'medium-disabled' : 'medium-primary'}
          disabled={!checkOK()}
          text={'continue'}
          onPress={onClick}
        />
      </View>
      {isBlur && <BlurViewHeader />}
    </ImageBackground>
  );
});
export default Step8;
const styles = StyleSheet.create({
  main: {width: '100%', flex: 1},
  txt: {
    textDecorationLine: 'underline',
  },
  viewBtn: {
    position: 'absolute',
    bottom: verticalScale(space_40),
    right: scale(space_20),
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    alignItems: 'center',
    paddingHorizontal: scale(space_20),
    paddingVertical: verticalScale(space_20),
  },
  txtDesc: {
    marginTop: verticalScale(space_4),
    marginBottom: verticalScale(space_16),
    textAlign: 'justify',
  },
  viewHeader: {
    alignItems: 'flex-start',
    paddingHorizontal: scale(space_20),
  },
});
