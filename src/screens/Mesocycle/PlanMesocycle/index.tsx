import {
  StyleSheet,
  Text,
  View,
  Platform,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import React, {memo} from 'react';
import {scale, verticalScale} from '~/utils/styles';
import {Colors} from '~/style';
import {Dropdown} from 'react-native-element-dropdown';
import {
  space_12,
  space_16,
  space_20,
  space_24,
  space_4,
  space_8,
  space_80,
} from '~/constants';
import {
  CustomButton,
  ThreeOption,
  HeaderComponent,
  HandCraftedMesocycle,
  ImageBackground,
} from '~/components';
import {Gstyles} from '~/style/Gstyles';
import {CheckedSvg} from '~/assets/icons';
import {usePlanMesocycle} from '~/hooks/useMesocycle';
import {planHandCraftedType, UserMesocyclesItem} from '~/types/mesocycle';

const ViewInfoUserMesocycle = memo(
  ({
    selecteUserMesocycles,
    userMesocyclesItems,
  }: {
    selecteUserMesocycles: string;
    userMesocyclesItems: UserMesocyclesItem[];
  }) => {
    if (selecteUserMesocycles !== '') {
      const item = userMesocyclesItems.find(
        p => p.value === selecteUserMesocycles,
      );
      const userMesocycleDaysItems =
        item?.item?.jsonData &&
        JSON.parse(item?.item?.jsonData)?.userMesocycleDays;

      return (
        <View style={styles.viewCopyMeso}>
          <View style={styles.viewDot}></View>
          <Text style={[Gstyles.txt_14_400_Gray_400, {color: Colors.GRAY_300}]}>
            {`${item?.item?.weekReload} Weeks- ${userMesocycleDaysItems?.length} days / Week`}
          </Text>
        </View>
      );
    }
  },
);

const RenderDropdownItem = memo(({item}: {item: UserMesocyclesItem}) => {
  return (
    <View style={styles.itemContainer}>
      <Text
        style={[
          Gstyles.txt_13_Gray_100,
          {marginRight: verticalScale(space_12)},
        ]}>
        {item?.label}
      </Text>

      {item?.item?.endTime !== '' &&
      item?.item?.endTime != null &&
      item?.item?.weekReload === item?.item?.startWeek ? (
        <CheckedSvg />
      ) : null}
      {item?.item?.start ? (
        <View style={styles.viewPlay}>
          <Text style={[Gstyles.txt_10_Gray_300, styles.titleS]}>
            In progress
          </Text>
        </View>
      ) : null}
    </View>
  );
});
const PlanMesocycle: React.FC<{}> = memo(() => {
  const {
    plan,
    isBack,
    isSideBar,
    setPlan,
    ref,
    userMesocycleDraft,
    handleScroll,
    workoutPlansM,
    workoutPlansW,
    clickMesocycleDraft,
    navigateMesocycle,
    setSelectedUserMesocycles,
    userMesocyclesItems,
    selecteUserMesocycles,
    checkDisable,
  } = usePlanMesocycle();
  return (
    <ImageBackground>
      <HeaderComponent
        isBack={isBack}
        namePage={'Plan a mesocycle'}
        sideBar={isSideBar}
      />
      <View
        style={[
          Gstyles.mainCard,
          Gstyles.flex,
          {marginTop: verticalScale(space_80 + space_12)},
        ]}>
        <ThreeOption
          plan={plan}
          setPlan={(val: number) => {
            setPlan(val);
            ref.current?.scrollToIndex({
              index: val,
              animated: true,
            });
          }}
          items={['Choose a preset', 'Create custom', 'Copy previous']}
        />
        <View
          style={[
            styles.viewDraft,
            userMesocycleDraft && {
              backgroundColor: Colors.YELLOW_400,
            },
          ]}>
          {userMesocycleDraft && (
            <TouchableOpacity onPress={clickMesocycleDraft}>
              <Text>CONTINUE PLAN IN PROGRESS</Text>
            </TouchableOpacity>
          )}
        </View>

        <FlatList
          ref={ref}
          onMomentumScrollEnd={handleScroll}
          horizontal
          pagingEnabled
          initialScrollIndex={0}
          snapToAlignment={'start'}
          decelerationRate={'fast'}
          showsHorizontalScrollIndicator={false}
          data={Array.from(Array(3).keys())}
          keyExtractor={item => item.toString()}
          onScrollToIndexFailed={info => {
            const wait = new Promise(resolve => setTimeout(resolve, 500));
            wait.then(() => {
              ref.current?.scrollToIndex({index: info.index, animated: true});
            });
          }}
          renderItem={({item, index}) => {
            return (
              <>
                {index === 0 ? (
                  <HandCraftedMesocycle
                    key={Math.random() + ''}
                    updateItemsHandCrafted={(val: planHandCraftedType) => {
                      navigateMesocycle(val);
                    }}
                    workoutPlansM={workoutPlansM}
                    workoutPlansW={workoutPlansW}
                  />
                ) : (
                  <>
                    {index === 1 ? (
                      <View
                        key={Math.random() + ''}
                        style={[styles.viewPresetMesocycle]}>
                        <View style={styles.viewPresetMesocycleContent}>
                          <Text style={[Gstyles.txt_16_bold_Green_100]}>
                            Custom meso
                          </Text>
                          <Text
                            style={[
                              styles.txtHeaderDrop,
                              Gstyles.txt_13_Gray_200,
                            ]}>
                            If you know how to plan your own mesocycle, use this
                            option to create a new meso from the ground up with
                            a blank canvas.
                          </Text>
                        </View>
                      </View>
                    ) : (
                      <>
                        {index === 2 && (
                          <View style={[styles.viewPresetMesocycle]}>
                            <View style={styles.viewPresetMesocycleContent}>
                              <Text style={[Gstyles.txt_16_bold_Green_100]}>
                                Copy meso
                              </Text>
                              <Text
                                style={[
                                  styles.txtHeaderDrop,
                                  Gstyles.txt_13_Gray_200,
                                ]}>
                                Use a previous mesocycle as a template for your
                                next one. We will use the structure from your
                                final accumulation week but you’re totally free
                                to change things around as you see fit.
                              </Text>
                              <Text
                                style={[
                                  styles.txtHeaderDrop,
                                  Gstyles.txt_13_Gray_200,
                                ]}>
                                Mesocycles
                              </Text>
                              <View style={[styles.viewDropdown]}>
                                <Dropdown
                                  onChange={(val: UserMesocyclesItem) => {
                                    setSelectedUserMesocycles(val.value);
                                  }}
                                  data={userMesocyclesItems}
                                  placeholder="Nothing yet..."
                                  placeholderStyle={Gstyles.txt_13_Gray_400}
                                  labelField="label"
                                  valueField="value"
                                  value={selecteUserMesocycles}
                                  style={Gstyles.dropdown}
                                  itemTextStyle={Gstyles.txt_13_Gray_200}
                                  selectedTextStyle={Gstyles.txt_13_Gray_200}
                                  inputSearchStyle={Gstyles.txt_13_Gray_200}
                                  autoScroll={true}
                                  flatListProps={{
                                    showsVerticalScrollIndicator: true,
                                    persistentScrollbar: true,
                                  }}
                                  containerStyle={[
                                    Gstyles.dropdownContent,
                                    Platform.OS == 'android' && {
                                      marginTop: verticalScale(10),
                                    },
                                  ]}
                                  renderItem={item => {
                                    return <RenderDropdownItem item={item} />;
                                  }}
                                />
                              </View>
                              {selecteUserMesocycles !== '' && (
                                <ViewInfoUserMesocycle
                                  selecteUserMesocycles={selecteUserMesocycles}
                                  userMesocyclesItems={userMesocyclesItems}
                                />
                              )}
                            </View>
                          </View>
                        )}
                      </>
                    )}
                  </>
                )}
              </>
            );
          }}
        />
        {plan !== 0 ? (
          <View style={styles.viewBtn}>
            <CustomButton
              type={checkDisable ? 'medium-disabled' : 'medium-primary'}
              text="continue"
              disabled={checkDisable}
              onPress={() => {
                navigateMesocycle(null);
              }}
            />
          </View>
        ) : null}
      </View>
    </ImageBackground>
  );
});
export default PlanMesocycle;

const styles = StyleSheet.create({
  viewDropdown: {
    width: '100%',
    marginVertical: verticalScale(space_8),
  },
  viewPresetMesocycle: {
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginHorizontal: scale(space_4),
    width: scale(340),
  },
  viewPresetMesocycleContent: {
    paddingHorizontal: scale(space_24),
    paddingVertical: verticalScale(space_20),
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    width: '100%',
    backgroundColor: Colors.GRAY_900,
  },
  txtHeaderDrop: {
    marginTop: verticalScale(space_16),
    width: '100%',
    textAlign: 'justify',
  },
  viewBtn: {
    position: 'absolute',
    bottom: verticalScale(space_20),
    right: scale(space_20),
  },
  viewCopyMeso: {
    marginTop: verticalScale(space_16),
    marginLeft: scale(space_8),
    flexDirection: 'row',
  },
  viewDot: {
    width: scale(space_4),
    height: verticalScale(space_4),
    borderRadius: 10,
    backgroundColor: Colors.GREEN_100,
    marginRight: scale(space_8),
    top: verticalScale(space_8),
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingVertical: verticalScale(space_16),
    paddingHorizontal: scale(space_16),
  },
  titleS: {
    paddingHorizontal: scale(space_12),
    paddingVertical: verticalScale(space_4),
  },
  viewPlay: {
    backgroundColor: Colors.YELLOW_700,
    borderRadius: 92,
  },
  viewDraft: {
    width: scale(340),
    height: scale(40),
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: verticalScale(space_8),
    marginHorizontal: scale(space_4),
  },
});
