import React, {memo} from 'react';
import {
  StyleSheet,
  View,
  StatusBar,
  TouchableOpacity,
  Text,
  Platform,
} from 'react-native';
import {
  AllPortion,
  BottomShDiet,
  EditDiet,
  AddCombo,
  BlurViewHeader,
  ModalAddWeeklychekin,
  DietDayCard,
} from '~/components';
import {scale, verticalScale} from '~/utils/styles';
import {HamburgerSvg, WarningSvg} from '~/assets/icons';
import {goBack, toggleDrawer} from '~/navigation/Methods';
import {Colors} from '~/style';
import {space_12, space_16, space_20, space_28, space_4} from '~/constants';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import moment from 'moment';
import {Gstyles} from '~/style/Gstyles';
import {useDietDay} from '~/hooks/useDiet';

interface Props {
  setShowThreeOption: any;
}
const DietDayScreen: React.FC<Props> = memo(props => {
  const {
    showEditDiet,
    showAddCombo,
    Event,
    handleScroll,
    data,
    mealPress,
    checkWarning,
    bottomSheetRef,
    isScroll,
    showUpdateWeeklychekin,
    setShowUpdateWeeklychekin,
    selectedMeal,
    comboMeal,
    editMeal,
    setShowEditDiet,
    setShowAddCombo,
    allDays,
    updateEvent,
  } = useDietDay(props);
  const header = React.useMemo(() => {
    return (
      <View style={[styles.headerStyle]}>
        <StatusBar
          backgroundColor={'transparent'}
          barStyle="dark-content"
          translucent={true}
        />
        <TouchableOpacity
          style={styles.leftStyle}
          onPress={() => {
            goBack();
          }}>
          <SimpleLineIcons name="arrow-left" style={styles.arrowLeft} />
        </TouchableOpacity>
        <View style={styles.layoutContainer}>
          <TouchableOpacity
            style={[styles.viewSVG, {alignItems: 'flex-end'}]}
            disabled={Event.index == 0}
            onPress={() => {
              Event.index > 0 &&
                updateEvent({
                  index: Event.index - 1,
                });
            }}>
            <SimpleLineIcons
              name="arrow-left"
              color={Event.index > 0 ? Colors.GRAY_100 : Colors.GRAY_600}
            />
          </TouchableOpacity>

          <Text
            style={[Gstyles.txt_16_Gray_100, styles.titleStyle]}
            numberOfLines={1}>
            {allDays[Event.index] === moment().format('ddd MMM DD, yyyy')
              ? 'Today'
              : allDays[Event.index] ===
                moment().add(1, 'day').format('ddd MMM DD, yyyy')
              ? 'Tomorrow'
              : allDays[Event.index] ===
                moment().add(-1, 'day').format('ddd MMM DD, yyyy')
              ? 'Yesterday'
              : allDays[Event.index]?.split(',')[0]}
          </Text>
          <TouchableOpacity
            style={[styles.viewSVG, {alignItems: 'flex-start'}]}
            disabled={allDays.length - 1 == Event.index}
            onPress={() => {
              Event.index < allDays.length - 1 &&
                updateEvent({
                  index: Event.index + 1,
                });
            }}>
            <SimpleLineIcons
              name="arrow-right"
              color={
                Event.index < allDays.length - 1
                  ? Colors.GRAY_100
                  : Colors.GRAY_500
              }
            />
          </TouchableOpacity>
        </View>
        <TouchableOpacity onPress={() => toggleDrawer()} style={styles.MenuSvg}>
          <HamburgerSvg />
        </TouchableOpacity>
      </View>
    );
  }, [Event.index, allDays, updateEvent]);
  return (
    <View style={Gstyles.flex}>
      {!showEditDiet && !showAddCombo && (
        <View style={styles.mainH}>
          {header}
          <View style={styles.mainContainer}>
            <AllPortion
              tP={Event.sumProteinT}
              tF={Event.sumFatT}
              tC={Event.sumCarbsT}
              vP={Event.sumProtein}
              vF={Event.sumFat}
              vC={Event.sumCarbs}
              showWarning={true}
              showCal={true}
            />
            {checkWarning && (
              <View style={styles.viewMacro}>
                <WarningSvg size={'15'} />
                <Text style={Gstyles.txt_12_Blue_100}>
                  Reallocate macros from other meals or modify your portion.
                </Text>
              </View>
            )}
          </View>
        </View>
      )}

      <View
        style={[
          styles.main,
          checkWarning
            ? {marginTop: verticalScale(space_28)}
            : {marginTop: verticalScale(space_12)},
        ]}>
        <DietDayCard
          handleScroll={handleScroll}
          listData={Event.listData}
          wakeUpTime={Event.wakeUpTime}
          workoutStartTime={Event.workoutStartTime}
          workoutEndTime={Event.workoutEndTime}
          sleepTime={Event.sleepTime}
          busyStartTime={Event.busyStartTime}
          busyEndTime={Event.busyEndTime}
          showEditDiet={showEditDiet}
          showAddCombo={showAddCombo}
          data={data}
          mealPress={mealPress}
        />
        <BottomShDiet
          bottomSheetRef={bottomSheetRef}
          cancel={() => bottomSheetRef.current?.forceClose()}
          selectedMeal={selectedMeal}
        />

        {showEditDiet && (
          <EditDiet
            show={showEditDiet}
            item={selectedMeal}
            onPressCombo={comboMeal}
            onPressEdit={() => editMeal()}
            close={() => {
              setShowEditDiet(false);
              props.setShowThreeOption(true);
            }}
          />
        )}
        {showAddCombo && (
          <AddCombo
            show={showAddCombo}
            item={selectedMeal}
            close={() => {
              setShowAddCombo(false);
              props.setShowThreeOption(true);
            }}
          />
        )}
      </View>
      {showUpdateWeeklychekin && (
        <ModalAddWeeklychekin
          show={showUpdateWeeklychekin}
          close={() => setShowUpdateWeeklychekin(false)}
        />
      )}
      {!showUpdateWeeklychekin &&
        !showAddCombo &&
        !showEditDiet &&
        isScroll && <BlurViewHeader height={checkWarning ? 180 : 160} />}
    </View>
  );
});
export default DietDayScreen;
const styles = StyleSheet.create({
  main: {
    flex: 1,
    width: '100%',
  },
  mainContainer: {
    width: '100%',
    paddingHorizontal: scale(space_20),
    paddingTop: verticalScale(space_4),
  },
  mainH: {
    zIndex: 99,
    position: 'absolute',
    width: '100%',
    top: 0,
  },
  headerStyle: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    height: Platform.OS === 'android' ? verticalScale(105) : verticalScale(85),
    alignItems: 'flex-end',
    paddingBottom: verticalScale(space_16),
    zIndex: 2,
  },
  leftStyle: {
    paddingLeft: scale(space_12),
  },
  arrowLeft: {
    fontSize: 18,
    color: Colors.BLACK,
  },
  layoutContainer: {
    alignItems: 'center',
    flexDirection: 'row',
    width: '30%',
    justifyContent: 'center',
  },
  titleStyle: {
    width: '100%',
    textAlign: 'center',
  },
  MenuSvg: {
    alignItems: 'center',
    paddingRight: scale(space_20),
  },
  viewSVG: {
    width: 25,
    height: 25,
    justifyContent: 'center',
  },
  blurView: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },
  viewMacro: {
    flexDirection: 'row',
    marginTop: verticalScale(space_12),
  },
});
