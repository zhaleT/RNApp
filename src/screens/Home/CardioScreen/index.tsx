import React, {useState, useEffect} from 'react';
import {StyleSheet, View, Keyboard} from 'react-native';
import {fontFamily, scale, verticalScale} from '~/utils/styles';
import {HeartIcon, HeartNoColor, StudyNoColor, StudySvg} from '~/assets/icons';
import {
  CardioListingLog,
  TwoOption,
  HistoryOfCardio,
  HeaderComponent,
  ScrollViewBlur,
  BlurViewHeader,
  ImageBackground,
} from '~/components';
import {space_56} from '~/constants';

const CardioScreen: React.FC<{navigation: any}> = React.memo(({}) => {
  const [keyboardStatus, setKeyboardStatus] = useState(false);
  const [selectLog, setSelectLog] = useState(true);
  const [loaded, setLoaded] = useState(false);
  const [isBlur, setIsBlur] = useState(false);

  useEffect(() => {
    if (!loaded) {
      setTimeout(() => {
        setLoaded(true);
      }, 500);
    }
  }, [loaded]);

  useEffect(() => {
    const showSubscription = Keyboard.addListener('keyboardDidShow', () => {
      setKeyboardStatus(true);
    });
    const hideSubscription = Keyboard.addListener('keyboardDidHide', () => {
      setKeyboardStatus(false);
    });

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, []);
  return (
    <ImageBackground>
      <View style={styles.main}>
        <View style={{zIndex: 99}}>
          <HeaderComponent isBack={true} namePage={'Cardio'} sideBar={true} />
        </View>
        <ScrollViewBlur setBlur={setIsBlur}>
          {selectLog ? (
            <View style={styles.fullHeight}>
              <CardioListingLog loaded={loaded} />
            </View>
          ) : (
            <View style={styles.fullHeight}>
              <HistoryOfCardio />
            </View>
          )}
        </ScrollViewBlur>
        {!keyboardStatus && loaded && (
          <View style={[styles.bottomTab]}>
            <TwoOption
              nameFirst="Cardio"
              nameSecond="Log"
              fontFamilyIn={fontFamily.semibold}
              fontSize={scale(16)}
              widthOptions={140}
              firstValue={selectLog}
              FirstIcon={<HeartIcon />}
              FirstIconNoColor={<HeartNoColor />}
              SecondIcon={<StudySvg />}
              SecondIconNoColor={<StudyNoColor />}
              disable={false}
              onPress={selectIn => setSelectLog(selectIn)}
            />
          </View>
        )}
        {(keyboardStatus || isBlur) && <BlurViewHeader />}
      </View>
    </ImageBackground>
  );
});
export default CardioScreen;

const styles = StyleSheet.create({
  main: {
    flex: 1,
    width: '100%',
  },
  bottomTab: {
    flex: 1,
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: verticalScale(space_56),
    alignItems: 'center',
    justifyContent: 'center',
  },
  fullHeight: {
    height: '100%',
  },
});
