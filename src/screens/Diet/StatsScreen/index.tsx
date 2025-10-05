import {StyleSheet, Text, View} from 'react-native';
import React, {memo} from 'react';
import {
  HeaderComponent,
  CustomButton,
  EndDiet,
  EndMyDiet,
  ScrollViewBlur,
  BlurViewHeader,
  LineChartWeekly,
} from '~/components';
import {Colors} from '~/style';
import {
  space_12,
  space_20,
  space_24,
  space_36,
  space_4,
  space_8,
} from '~/constants';
import {Gstyles} from '~/style/Gstyles';
import {scale, verticalScale} from '~/utils/styles';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {useDiet} from '~/hooks/useDiet';

const Items = memo(
  ({
    textTitle,
    value,
    valueItem,
    isRed,
  }: {
    textTitle: string;
    value: string;
    valueItem: string;
    isRed: boolean;
  }) => {
    return (
      <View
        style={[
          styles.viewText,
          !isRed && {marginTop: verticalScale(space_24)},
        ]}>
        <View>
          <Text style={Gstyles.txt_16_bold_Green_100}>{textTitle}</Text>
          <Text style={Gstyles.txt_13_Gray_400}>{value}</Text>
        </View>
        <View
          style={[styles.viewValue, !isRed && {borderColor: Colors.GREEN_600}]}>
          <Text
            style={
              isRed
                ? [styles.txt, Gstyles.txt_16_Red_500]
                : [styles.txt, {color: Colors.GREEN_600}]
            }>
            {valueItem}
          </Text>
        </View>
      </View>
    );
  },
);
interface Props {
  setShowThreeOption: any;
}
const StatsScreen: React.FC<Props> = memo(props => {
  const {
    setBlur,
    longestDatas,
    afterTodayByFoodDatas,
    afterTodayDatas,
    weight,
    targetWeight,
    mu,
    weightLoss,
    data,
    dataWeeklyChekin,
    dataWeeklyItems,
    cmplatedDays,
    allDays,
    setShowEndDiet,
    showEndDiet,
    setShowEndMyDiet,
    showEndMyDiet,
    isBlur,
  } = useDiet();
  return (
    <View style={[Gstyles.flex]}>
      <View style={styles.header}>
        <HeaderComponent isBack={true} namePage={'Stats'} sideBar={true} />
      </View>
      <View style={styles.main}>
        <ScrollViewBlur
          setBlur={setBlur}
          paddinBottom={200}
          showScrollbar={false}>
          <Items
            textTitle="Meal check-in streak"
            value={`Longest: ${longestDatas.length}`}
            valueItem={`${longestDatas.length}`}
            isRed={true}
          />
          <Items
            textTitle="Meal check adherence"
            value={`Total: ${afterTodayByFoodDatas.length}/${afterTodayDatas.length}`}
            valueItem={`% ${
              afterTodayDatas.length === 0
                ? 0
                : Math.round(
                    (afterTodayByFoodDatas.length / afterTodayDatas.length) *
                      100,
                  )
            }`}
            isRed={false}
          />
          <Items
            textTitle="Pounds from goal"
            value={`Goal: ${weight} ${mu === '1' ? ' kg' : ' lb'}`}
            valueItem={`${Number(targetWeight) - Number(weight)} lb`}
            isRed={false}
          />
          <View style={[styles.viewText, {marginTop: verticalScale(space_24)}]}>
            <Text style={Gstyles.txt_16_bold_Green_100}>progress</Text>
            <View style={styles.progress}>
              <Text style={Gstyles.txt_16_Gray_400}>{weightLoss} lb </Text>
              {weightLoss ? (
                <>
                  {weightLoss > 0 ? (
                    <AntDesign
                      name="arrowdown"
                      color={Colors.GREEN_500}
                      size={15}
                    />
                  ) : (
                    <AntDesign
                      name="arrowup"
                      color={Colors.RED_500}
                      size={15}
                    />
                  )}
                </>
              ) : null}
            </View>
          </View>

          <>
            {!data.find(p => p.food !== '' && p.food != null) ? (
              <View style={[styles.viewText, styles.viewProgress]}>
                <Text style={Gstyles.txt_16_Gray_100}>
                  Your diet hasn't started yet. Please check back later for a
                  graph of your progress.
                </Text>
              </View>
            ) : (
              <>
                {!dataWeeklyChekin ||
                dataWeeklyChekin?.length <= 0 ||
                dataWeeklyItems.length <= 1 ? (
                  <View style={[styles.viewText, styles.viewProgress]}>
                    <Text style={Gstyles.txt_16_Gray_100}>
                      Please weigh in at least once to view the graph.
                    </Text>
                  </View>
                ) : (
                  <View style={styles.viewWeekly}>
                    {dataWeeklyItems.length > 1 && (
                      <View style={{flex: 1}}>
                        <View style={styles.container}>
                          <LineChartWeekly
                            dataWeeklyItems={dataWeeklyItems}
                            weight={weight}
                            targetWeight={targetWeight}
                          />
                        </View>
                      </View>
                    )}
                  </View>
                )}
              </>
            )}
          </>
          <View
            style={[
              styles.viewMainText2,
              {marginTop: verticalScale(space_36)},
            ]}>
            <View style={styles.viewText2}>
              <Text
                style={
                  Gstyles.txt_16_bold_Green_100
                }>{`${cmplatedDays.length} of ${data.length} days completed`}</Text>
              <Text style={Gstyles.txt_16_Gray_400}>{`Ends on ${
                allDays[allDays.length - 1]
              }`}</Text>
            </View>
          </View>
          <View style={styles.viewMainText2}>
            <Text style={Gstyles.txt_16_bold_Green_100}>End this diet</Text>
            <Text style={Gstyles.txt_16_Gray_400}>
              Your workout will not change if youchange your diet. Check out FAQ
              for more details.
            </Text>
            <View style={styles.viewBtn}>
              <CustomButton
                type={'medium-error'}
                text="End diet"
                onPress={() => {
                  props.setShowThreeOption(false);
                  setShowEndDiet(true);
                }}
              />
            </View>
          </View>
        </ScrollViewBlur>
      </View>
      {showEndDiet && (
        <EndDiet
          show={showEndDiet}
          close={() => {
            setShowEndDiet(false);
            props.setShowThreeOption(true);
          }}
          endMyDiet={() => {
            setShowEndDiet(false);
            setTimeout(() => {
              setShowEndMyDiet(true);
            }, 100);
            props.setShowThreeOption(true);
          }}
        />
      )}
      {showEndMyDiet && (
        <EndMyDiet
          show={showEndMyDiet}
          close={() => {
            setShowEndMyDiet(false);
            props.setShowThreeOption(true);
          }}
        />
      )}
      {!showEndMyDiet && isBlur && <BlurViewHeader />}
    </View>
  );
});
export default StatsScreen;
const styles = StyleSheet.create({
  main: {
    flex: 1,
    width: '100%',
    paddingHorizontal: scale(space_20),
  },
  viewText: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  viewText2: {
    width: '50%',
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomColor: Colors.GRAY_400,
    borderBottomWidth: 1,
    paddingVertical: verticalScale(space_12),
  },
  viewMainText2: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: verticalScale(space_4),
  },
  viewValue: {
    borderRadius: 4,
    borderWidth: 1,
    borderColor: Colors.RED_500,
    alignItems: 'center',
    justifyContent: 'center',
  },
  txt: {
    paddingHorizontal: scale(space_12),
    paddingVertical: verticalScale(space_8),
  },
  viewBtn: {
    marginTop: verticalScale(space_12),
  },
  viewProgress: {
    marginTop: verticalScale(space_8),
    height: '15%',
    width: '100%',
    borderWidth: 1,
    borderColor: Colors.GRAY_400,
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    paddingHorizontal: scale(space_8),
    paddingVertical: verticalScale(space_8),
    borderRadius: 5,
  },
  header: {
    zIndex: 5,
    width: '100%',
    position: 'absolute',
    top: 0,
  },
  progress: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: verticalScale(space_36),
  },
  viewWeekly: {
    width: '100%',
    height: verticalScale(200),
  },
});
