import React, {memo} from 'react';
import {
  StyleSheet,
  Text,
  View,
  Platform,
  TouchableOpacity,
  Animated,
} from 'react-native';
import {scale, verticalScale} from '~/utils/styles';
import {Colors} from '~/style';
import {
  CustomButton,
  AnimatedBlurViewHeader,
  HeaderComponent,
  FilterProgressPic,
  ContainerCardMain,
  ImageBackground,
  ItemProgressPic,
} from '~/components';
import {Gstyles} from '~/style/Gstyles';
import Image from 'react-native-fast-image';
import {navigate} from '~/navigation/Methods';
import {
  heightSize,
  space_16,
  space_20,
  space_28,
  space_32,
  space_4,
  space_40,
  space_56,
  space_8,
  space_80,
  weeklyEmp,
} from '~/constants';
import {SetsIcon, SortSvg} from '~/assets/icons';
import {useProgressPic} from '~/hooks/useProgressPic';

const ProgressPicScreen: React.FC<{}> = memo(() => {
  const {
    forceRender,
    showList,
    setShowList,
    dataItems,
    isScroll,
    handleScroll,
    showFilter,
    setShowFilter,
    itemHeader,
    weeklyChekindData,
    filter,
    setFilter,
    userSetting,
    selectItemImage,
    selectImage,
  } = useProgressPic();
  return (
    <ImageBackground>
      {!weeklyChekindData || weeklyChekindData?.length === 0 ? (
        <>
          <View style={styles.center}>
            <Image
              style={styles.imageStyle}
              resizeMode="cover"
              source={weeklyEmp}
            />
            <Text style={[Gstyles.header_20_Green_100, styles.titleEmp]}>
              Empty in Weekly Checkin
            </Text>
            <Text
              style={[Gstyles.txt_20_Gray_300, styles.subTitleEmp]}
              numberOfLines={2}>
              {'Log a weekly checkin and it will show up here.'}
            </Text>
          </View>
        </>
      ) : (
        <>
          <View style={styles.header}>
            <HeaderComponent
              isBack={true}
              namePage={'Progress Pics'}
              sideBar={true}
            />
            {itemHeader && isScroll && dataItems.length > 0 && (
              <View
                style={[
                  styles.subHeader,
                  {
                    top: verticalScale(
                      heightSize -
                        (Platform.OS === 'ios'
                          ? verticalScale(space_28)
                          : verticalScale(space_8)),
                    ),
                  },
                ]}>
                <Text
                  style={[Gstyles.txt_13_bold_Gray_200, styles.viewHeaderDate]}>
                  {itemHeader.headerDate}
                </Text>
                <View style={styles.flexRow}>
                  <Text style={Gstyles.txt_13_bold_Green_100}>
                    {itemHeader.nameUserMesocycle}
                  </Text>
                  <View style={styles.viewDot} />
                  <Text style={Gstyles.txt_13_bold_Gray_200}>
                    {itemHeader.goal}
                  </Text>
                </View>
                <TouchableOpacity
                  style={{width: '10%'}}
                  onPress={() => setShowList(!showList)}>
                  <SetsIcon />
                </TouchableOpacity>
              </View>
            )}
          </View>
          <View style={styles.content}>
            {dataItems.length === 0 ? (
              <>
                <View style={styles.center}>
                  <Image
                    style={styles.imageStyle}
                    resizeMode="cover"
                    source={weeklyEmp}
                  />
                  <Text style={[Gstyles.header_20_Green_100, styles.titleEmp]}>
                    Empty in Weekly Checkin
                  </Text>
                  <Text
                    style={[Gstyles.txt_20_Gray_300, styles.subTitleEmp]}
                    numberOfLines={2}>
                    {"Sorry we couldn't find any matches"}
                  </Text>
                </View>
              </>
            ) : (
              <Animated.FlatList
                scrollEventThrottle={30}
                onScroll={Animated.event(
                  [
                    {
                      nativeEvent: {
                        contentOffset: {
                          y: forceRender,
                        },
                      },
                    },
                  ],

                  {
                    useNativeDriver: true,
                    listener: event => {
                      handleScroll(event);
                    },
                  },
                )}
                data={dataItems}
                renderItem={({item, index}) => {
                  return (
                    <ItemProgressPic
                      item={item}
                      setShowList={() => setShowList(prev => !prev)}
                      showList={showList}
                      userSetting={userSetting}
                      selectItemImage={selectItemImage}
                      selectImage={selectImage}
                      index={index}
                    />
                  );
                }}
                contentContainerStyle={{
                  paddingBottom: verticalScale(200),
                  marginTop: verticalScale(heightSize),
                }}
              />
            )}

            {!showList && (
              <View style={styles.btn}>
                <ContainerCardMain onPress={() => setShowFilter(!showFilter)}>
                  <View style={styles.viewSVG}>
                    <SortSvg size={'20'} />
                  </View>
                </ContainerCardMain>
                {(filter.dateEnd !== '' ||
                  filter.dateStart !== '' ||
                  filter.goal.length > 0) && <View style={styles.dot} />}
                <View style={styles.marginRight}>
                  <CustomButton
                    type={
                      selectImage.length === 2
                        ? 'small-primary'
                        : 'small-disabled2'
                    }
                    disabled={selectImage.length !== 2}
                    text={'Compare'}
                    onPress={() =>
                      selectImage.length === 2 &&
                      navigate('ProgressPicCompareRoot', {
                        screen: 'ProgressPicCompareScreen',
                        params: {
                          comps: selectImage,
                        },
                      })
                    }
                  />
                </View>
              </View>
            )}
          </View>
        </>
      )}
      {isScroll && (
        <AnimatedBlurViewHeader height={140} forceRender={forceRender} />
      )}
      {showFilter && (
        <FilterProgressPic
          show={showFilter}
          close={() => setShowFilter(false)}
          apply={(date, typeGoal) => {
            setShowFilter(false);
            setFilter({
              dateStart: date.dateStart,
              dateEnd: date.dateEnd,
              goal: typeGoal,
            });
          }}
          dateStart={filter.dateStart}
          dateEnd={filter.dateEnd}
          goal={filter.goal}
          clearItems={() => setFilter({dateStart: '', dateEnd: '', goal: []})}
        />
      )}
    </ImageBackground>
  );
});
export default ProgressPicScreen;
const styles = StyleSheet.create({
  header: {
    zIndex: 5,
    width: '100%',
    position: 'absolute',
    top: 0,
    alignItems: 'center',
    left: 0,
    right: 0,
  },
  subHeader: {
    flexDirection: 'row',
    width: '100%',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    height: verticalScale(space_32),
    zIndex: 99,
    flex: 1,
  },
  btn: {
    position: 'absolute',
    bottom: verticalScale(space_20),
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '57%',
    paddingHorizontal: scale(space_16),
    paddingVertical: scale(space_8),
  },
  marginRight: {},
  imageStyle: {
    height: scale(301),
    width: scale(301),
    alignItems: 'center',
    borderRadius: 50,
    marginTop: verticalScale(110),
  },
  titleEmp: {
    paddingTop: verticalScale(space_56),
    textAlign: 'center',
  },
  subTitleEmp: {
    paddingHorizontal: scale(space_80),
    paddingTop: verticalScale(space_20),
    textAlign: 'center',
  },
  center: {
    alignItems: 'center',
    paddingTop: verticalScale(space_80),
  },
  viewDot: {
    width: scale(space_4),
    height: scale(space_4),
    borderRadius: 100,
    backgroundColor: Colors.GRAY_200,
    marginHorizontal: scale(space_4),
  },
  dot: {
    width: scale(10),
    height: scale(10),
    backgroundColor: Colors.GREEN_400,
    borderRadius: 100,
    bottom: verticalScale(space_40),
    right: scale(167),
    zIndex: 2,
    position: 'absolute',
  },
  flexRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewSVG: {
    paddingHorizontal: scale(space_8),
    paddingVertical: verticalScale(space_8),
  },
  viewHeaderDate: {
    textDecorationLine: 'underline',
    marginLeft: verticalScale(space_8),
  },
  content: {
    zIndex: 1,
    flex: 1,
  },
});
