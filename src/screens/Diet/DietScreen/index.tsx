import React, {memo, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {ImageBackground, ThreeOption} from '~/components';
import HistoryDietScreen from '../HistoryDietScreen';
import DietDayScreen from '../DietDayScreen';
import StatsScreen from '../StatsScreen';
import {space_28} from '~/constants';
import {verticalScale} from '~/utils/styles';

const DietScreen: React.FC<{}> = memo(() => {
  const [plan, setPlan] = useState(0);
  const [showThreeOption, setShowThreeOption] = useState(true);
  return (
    <ImageBackground>
      {plan === 0 ? (
        <DietDayScreen
          setShowThreeOption={(val: boolean) => setShowThreeOption(val)}
        />
      ) : plan === 1 ? (
        <HistoryDietScreen />
      ) : (
        <StatsScreen
          setShowThreeOption={(val: boolean) => setShowThreeOption(val)}
        />
      )}
      {showThreeOption && (
        <View style={styles.viewThreeOption}>
          <ThreeOption
            plan={plan}
            setPlan={(selectIn: number) => {
              setPlan(selectIn);
            }}
            width="25%"
            items={['Diet', 'Missed meals', 'Stats']}
            height="70%"
          />
        </View>
      )}
    </ImageBackground>
  );
});
export default DietScreen;
const styles = StyleSheet.create({
  viewThreeOption: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: verticalScale(space_28),
    position: 'absolute',
    bottom: 0,
    width: '100%',
  },
});
