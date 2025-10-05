import React, { ReactNode } from 'react';
import {
  ScrollView,
  TouchableHighlight,
  View,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
} from 'react-native';
import { Colors } from '~/style';
import { fontFamily, scale, verticalScale } from '~/utils/styles';
import {
  CalenderSvg,
  HomeSvg,
  HumanPic,
  SettingSvg,
  StudySvg,
  RemoveSvg,
  BowlSvg,
  FitnessWeightSvg,
  HeartIcon,
  TimerSvg,
  CheckinSvg,
} from '~/assets/icons';
import {
  Sculp_bg,
  space_12,
  space_16,
  space_20,
  space_4,
  space_8,
} from '~/constants';
import { closeDrawer } from '../Methods';
import { useSelector } from 'react-redux';
import DeviceInfo from 'react-native-device-info';
import {
  getFocusedRouteNameFromRoute,
  useRoute,
} from '@react-navigation/native';
import { screens as screensCardio } from '../Stack/CardioStack';
import { screens as screensDiet } from '../Stack/DietStack';
import { screens as screensFood } from '../Stack/FoodStack';
import { screens as screensHome } from '../Stack/HomeStack';
import { screens as screensIntervalTimer } from '../Stack/IntervalTimerStack';
import { screens as screensMesocycle } from '../Stack/MesocycleStack';
import { screens as screensProfile } from '../Stack/ProfileStack';
import { screens as screensProgressPics } from '../Stack/ProgressPicsStack';
import { screens as screensTraining } from '../Stack/TrainingStack';
import { screens as screensWeeklyCheckin } from '../Stack/WeeklyCheckinStack';
import { screens as screensWorkout } from '../Stack/WorkoutStack';
import { screens as screensClients } from '../Stack/ClientsStack';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

import { compareTodayDate } from '~/functions';

const SideMenu = ({
  state,
  navigation,
}: {
  state: any;
  navigation: NavigationProp;
}) => {
  const onboardingDiet = useSelector(
    (state: any) => state?.onboardingDiet.value,
  );
  const userSetting = useSelector((state: RootState) => state?.user?.value);

  const dataDiet = useSelector((state: any) => state?.diet.value);
  let isAfterToday = false;
  if (Array.isArray(dataDiet) && dataDiet.length > 0) {
    isAfterToday = compareTodayDate(
      dataDiet.slice().sort((a, b) => b.index - a.index)[0].day,
    );
  }
  const userMesocycle = useSelector((state: any) => state.userMesocycle.value);
  const userMesocycleDays = useSelector(
    (state: any) => state.userMesocycleDays.value,
  );

  const route = useRoute();
  const namePageClick = getFocusedRouteNameFromRoute(route);
  console.log('namePageClick', namePageClick);
  let activeScreen = 'Home';
  if (screensCardio.find(p => p.name == namePageClick)) activeScreen = 'Cardio';
  if (
    screensDiet.find(p => p.name == namePageClick) ||
    screensFood.find(p => p.name == namePageClick)
  )
    activeScreen = 'Diet';
  if (screensHome.find(p => p.name == namePageClick)) activeScreen = 'Home';
  if (screensIntervalTimer.find(p => p.name == namePageClick))
    activeScreen = 'IntervalTimer';
  if (screensMesocycle.find(p => p.name == namePageClick))
    activeScreen = 'Mesocycle';
  if (screensProfile.find(p => p.name == namePageClick))
    activeScreen = 'Profile';
  if (screensProgressPics.find(p => p.name == namePageClick))
    activeScreen = 'ProgressPics';
  if (screensTraining.find(p => p.name == namePageClick))
    activeScreen = 'Training';
  if (screensWeeklyCheckin.find(p => p.name == namePageClick))
    activeScreen = 'WeeklyCheckin';
  if (screensWorkout.find(p => p.name == namePageClick))
    activeScreen = 'Workout';
  if (screensClients.find(p => p.name == namePageClick))
    activeScreen = 'Clients';
  const ShowListItem = React.useCallback(
    ({
      onPress,
      index,
      title,
      children,
      isActive,
    }: {
      onPress: any;
      index: number;
      title: string;
      children?: ReactNode;
      isActive?: boolean;
    }) => {
      return (
        <TouchableHighlight
          style={[
            styles.mainTitle,
            isActive ? { backgroundColor: Colors.GRAY_400 } : {},
          ]}
          underlayColor={'transparent'}
          onPress={() => onPress()}
        >
          <View style={[styles.textContainer]}>
            {children}
            <Text style={styles.titleText}>{title}</Text>
          </View>
        </TouchableHighlight>
      );
    },
    [],
  );
  const versionName = DeviceInfo.getVersion();
  return (
    <View style={styles.container}>
      <Image style={styles.imageStyle} source={Sculp_bg} />
      <ScrollView>
        <View style={styles.headerTxt}>
          <Text style={styles.headerText}>Sculp</Text>
          <TouchableOpacity onPress={() => closeDrawer()}>
            <RemoveSvg colorWhite={true} />
          </TouchableOpacity>
        </View>
        <View style={styles.dividerLine} />
        <ShowListItem
          title="Home"
          index={1}
          onPress={() => {
            userMesocycle
              ? navigation?.navigate('HomeStack', {
                  screen: 'HomeRoot',
                  params: {
                    screen: 'HomeScreen',
                  },
                })
              : navigation?.navigate('MesocycleStack', {
                  screen: 'MesocycleRoot',
                  params: {
                    screen: 'MesocycleScreen',
                  },
                });
          }}
          isActive={activeScreen == 'Home'}
        >
          <HomeSvg />
        </ShowListItem>
        <View style={{ height: verticalScale(15) }} />
        <Text style={styles.subText}>Create/View</Text>
        <TouchableHighlight
          style={[
            styles.mainTitle,
            activeScreen == 'Workout'
              ? { backgroundColor: Colors.GRAY_400 }
              : {},
          ]}
          underlayColor={'transparent'}
          onPress={() => {
            const playUserMesocycle = userMesocycle;
            const playUserMesocycleDays = userMesocycleDays.filter(
              p =>
                p.userMesocycleId == playUserMesocycle.id &&
                p.week == playUserMesocycle.startWeek && //playUserMesocycle.startWeek
                !p.isDelete,
            );
            const items = playUserMesocycleDays
              .filter(p => p.endTime == null)
              .sort((a, b) => a.indexInWeek - b.indexInWeek);
            const activeItem = items.find(p => p.start);
            if (activeItem) {
              navigation?.navigate('WorkoutStack', {
                screen: 'StartedWorkoutRoot',
                params: {
                  screen: 'StartedWorkoutScreen',
                  params: {
                    name: `Week ${playUserMesocycle.startWeek} - Day ${
                      activeItem?.indexInWeek + 1
                    } - ${activeItem.day}`,
                    item: activeItem,
                  },
                },
              });
            } else
              navigation?.navigate('WorkoutStack', {
                screen: 'PreviewWorkoutRoot',
                params: {
                  screen: 'PreviewWorkoutScreen',
                  params: {
                    previewWorkout: items[0],
                    fromHome: true,
                    name: `Week ${playUserMesocycle.startWeek} - Day ${
                      items[0]?.indexInWeek + 1
                    } - ${items[0].day}`,
                  },
                },
              });
          }}
        >
          <View style={styles.textContainer}>
            <FitnessWeightSvg />
            <Text style={styles.titleText}>Current Workout</Text>
          </View>
        </TouchableHighlight>
        <ShowListItem
          title="Mesocycle"
          index={11}
          onPress={() => {
            navigation?.navigate('MesocycleStack', {
              screen: 'MesocycleRoot',
              params: {
                screen: 'MesocycleScreen',
              },
            });
          }}
          isActive={activeScreen == 'Mesocycle'}
        >
          <CalenderSvg />
        </ShowListItem>
        <TouchableHighlight
          style={[
            styles.mainTitle,
            activeScreen == 'Diet' ? { backgroundColor: Colors.GRAY_400 } : {},
          ]}
          underlayColor={'transparent'}
          onPress={() => {
            onboardingDiet.id &&
            dataDiet.length > 0 &&
            onboardingDiet.step == 'FinishOnBoardingDiet' &&
            isAfterToday
              ? navigation?.navigate('FoodStack', {
                  screen: 'DietRoot',
                  params: {
                    screen: 'DietScreen', //onboardingDiet.step,
                  },
                })
              : navigation?.navigate('DietStack', {
                  screen: 'OnBoardingScreenStep1',
                  params: {
                    showBack: true,
                  }, // onboardingDiet.step,
                });
          }}
        >
          <View style={styles.textContainer}>
            <BowlSvg />
            <Text style={styles.titleText}>Diet</Text>
          </View>
        </TouchableHighlight>
        <ShowListItem
          title="Cardio"
          index={11}
          isActive={activeScreen == 'Cardio'}
          onPress={() => {
            navigation?.navigate('CardioStack', {
              screen: 'CardioRoot',
              params: {
                screen: 'CardioStack',
              },
            });
          }}
        >
          <HeartIcon />
        </ShowListItem>
        <ShowListItem
          title="Interval Timer"
          index={11}
          onPress={() => {
            navigation?.navigate('IntervalTimerStack', {
              screen: 'IntervalTRoot',
              params: {
                screen: 'IntervalTScreen',
              },
            });
          }}
          isActive={activeScreen == 'IntervalTimer'}
        >
          <TimerSvg />
        </ShowListItem>
        <View style={{ height: verticalScale(15) }} />
        <Text style={styles.subText}>User</Text>
        <ShowListItem
          title="Profile"
          index={5}
          onPress={() => {
            navigation?.navigate('ProfileStack', {
              screen: 'ProfileRoot',
              params: {
                screen: 'ProfileScreen',
              },
            });
          }}
          isActive={activeScreen == 'Profile'}
        >
          <SettingSvg />
        </ShowListItem>
        <ShowListItem
          title="Training Log"
          index={12}
          onPress={() => {
            navigation?.navigate('TrainingStack', {
              screen: 'WorkoutHistoryRoot',
              params: {
                screen: 'WorkoutHistoryScreen',
              },
            });
          }}
          isActive={activeScreen == 'Training'}
        >
          <StudySvg />
        </ShowListItem>
        <ShowListItem
          title="Progress Pics"
          index={14}
          onPress={() => {
            navigation?.navigate('ProgressPicsStack', {
              screen: 'ProgressPicsRoot',
              params: {
                screen: 'ProgressPicScreen',
              },
            });
          }}
          isActive={activeScreen == 'ProgressPics'}
        >
          <HumanPic />
        </ShowListItem>
        <ShowListItem
          title="Weekly Checkin"
          index={14}
          onPress={() => {
            navigation?.navigate('WeeklyCheckinStack', {
              screen: 'WeeklyChRoot',
              params: {
                screen: 'WeeklyChScreen',
                params: {
                  onlyBodyWeight: false,
                },
              },
            });
          }}
          isActive={activeScreen == 'WeeklyCheckin'}
        >
          <CheckinSvg size="md" />
        </ShowListItem>
        {(userSetting.role === 'admin' ||
          (userSetting.coacheId !== '' && userSetting.coacheId !== null)) && (
          <ShowListItem
            title="Clients"
            index={14}
            onPress={() => {
              navigation?.navigate('ClientsStack', {
                screen: 'ClientsRoot',
                params: {
                  screen: 'ClientsScreen',
                  params: {
                    onlyBodyWeight: false,
                  },
                },
              });
            }}
            isActive={activeScreen === 'Clients'}
          >
            <FontAwesome name="users" size={20} color={Colors.WHITE} />
          </ShowListItem>
        )}
      </ScrollView>
      <View style={[styles.footer]}>
        <Text style={styles.version}>{`Version ${versionName}`} </Text>
      </View>
    </View>
  );
};
export default SideMenu;
const styles = StyleSheet.create({
  container: {
    width: scale(200),
    height: '100%',
    flex: 1,
    backgroundColor: Colors.GREEN_100,
    paddingRight: scale(space_20),
  },
  imageStyle: {
    width: '100%',
    position: 'absolute',
    bottom: 0,
  },
  headerTxt: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dividerLine: {
    height: verticalScale(2),
    width: '100%',
    backgroundColor: '#26605CD9',
    marginTop: verticalScale(space_12),
    marginBottom: verticalScale(space_16),
  },
  mainTitle: {
    borderTopRightRadius: 10,
    borderBottomRightRadius: 10,
    paddingVertical: verticalScale(space_4),
    marginVertical: verticalScale(space_8),
    paddingLeft: scale(space_8),
  },
  headerText: {
    fontSize: scale(50),
    color: Colors.GRAY_400,
    fontFamily: fontFamily.semibold,
    marginTop: verticalScale(space_4),
    paddingLeft: scale(space_12),
  },
  subText: {
    fontFamily: fontFamily.bold,
    fontSize: scale(13),
    color: Colors.WHITE,
    paddingBottom: verticalScale(space_16),
    paddingTop: verticalScale(space_4),
    paddingLeft: scale(space_12),
  },
  textContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: scale(space_16),
  },
  titleText: {
    marginLeft: scale(space_16),
    fontSize: scale(16),
    color: Colors.WHITE,
    fontFamily: fontFamily.regular,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    right: scale(space_20),
    height: verticalScale(space_20),
  },
  version: {
    fontFamily: fontFamily.regular,
    fontSize: scale(13),
    color: Colors.GRAY_1000,
  },
});
