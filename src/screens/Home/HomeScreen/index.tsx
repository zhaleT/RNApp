import React, { useCallback } from 'react';
import {
  View,
  FlatList,
  Platform,
  TouchableOpacity,
  Text,
  StyleSheet,
} from 'react-native';
import { Gstyles } from '~/style/Gstyles';
import {
  Essentials,
  FeedbackFab,
  HomeCard,
  ModalAllowGoogleFit,
  HeaderComponent,
  ImageBackground,
  ModalAddWeeklychekin,
} from '~/components';
import { Dropdown } from 'react-native-element-dropdown';
import { CheckedSvg } from '~/assets/icons';
import { itemDropdown } from '~/types/home';
import { useHome } from '~/hooks/useHome';
import { scale, verticalScale } from '~/utils/styles';
import {
  space_12,
  space_16,
  space_20,
  space_28,
  space_4,
  space_40,
  space_8,
  space_80,
} from '~/constants';

const HomeScreen: React.FC<{ navigation: any }> = React.memo(
  ({}) => {
    const {
      activeMesocycle,
      dropdownRef,
      weekData,
      selectWeek,
      setSelectWeek,
      listWorkout,
      previewWorkoutScreen,
      showAllowGoogleFit,
      AllowGoogleFit,
      stepsCount,
      setGoogleFit,
      manualInput,
      showUpdateWeeklychekin,
      setShowUpdateWeeklychekin,
    } = useHome();
    const renderDropdownItem = useCallback(
      (item: itemDropdown) => {
        return (
          <View style={styles.itemContainer}>
            <Text
              style={[
                Gstyles.txt_13_Gray_100,
                { marginRight: verticalScale(space_12) },
              ]}
            >
              {item.label}
            </Text>
            {activeMesocycle &&
            activeMesocycle?.startWeek > Number(item.label.split(' ')[1]) ? (
              <CheckedSvg />
            ) : null}
          </View>
        );
      },
      [activeMesocycle],
    );
    return (
      <ImageBackground>
        <HeaderComponent
          isBack={false}
          namePage={activeMesocycle?.name}
          sideBar={true}
        />
        <View style={Gstyles.mainContent}>
          <View style={styles.viewDropdown}>
            {weekData.length > 0 && selectWeek && activeMesocycle && (
              <View style={styles.dropdown}>
                <TouchableOpacity
                  style={styles.headerWeek}
                  onPress={() => dropdownRef?.current.open()} // Open dropdown on click
                >
                  <Text
                    style={Gstyles.txt_20_bold_Gray_100}
                  >{`${selectWeek.label}/`}</Text>
                  <Text style={Gstyles.txt_20_Gray_500}>
                    {`${activeMesocycle.weekReload}  `}
                    {activeMesocycle &&
                    activeMesocycle?.startWeek >
                      Number(selectWeek.label.split(' ')[1]) ? (
                      <View style={{ marginTop: verticalScale(2) }}>
                        <CheckedSvg />
                      </View>
                    ) : null}
                  </Text>
                </TouchableOpacity>
                <Dropdown
                  ref={dropdownRef}
                  onChange={val => {
                    setSelectWeek(val);
                  }}
                  data={weekData}
                  labelField="label"
                  valueField="value"
                  value={selectWeek}
                  itemTextStyle={Gstyles.txt_13_Gray_100}
                  selectedTextStyle={[
                    styles.headerTitle,
                    Gstyles.txt_20_bold_Gray_100,
                  ]}
                  inputSearchStyle={Gstyles.txt_13_Gray_100}
                  autoScroll={true}
                  flatListProps={{
                    showsVerticalScrollIndicator: true,
                    persistentScrollbar: true,
                  }}
                  containerStyle={[
                    Gstyles.dropdownContent,
                    styles.dopdownContent,
                    Platform.OS === 'android' && {
                      marginTop: verticalScale(space_8),
                    },
                  ]}
                  renderItem={renderDropdownItem}
                />
              </View>
            )}
          </View>
          <FlatList
            data={listWorkout}
            renderItem={({ item, index }: { item: any; index: number }) => {
              return (
                <HomeCard
                  key={Math.random() + ''}
                  index={index}
                  item={item}
                  previewWorkoutScreen={previewWorkoutScreen}
                  start={
                    listWorkout.find(p => p.start && p.endTime == null) ?? null
                  }
                />
              );
            }}
            keyExtractor={(item, index) => {
              return index.toString();
            }}
            horizontal
            style={styles.contentList}
            showsHorizontalScrollIndicator={false}
          />
          <Essentials stepsCount={stepsCount} />
          <View style={styles.mapImg} />
          <FeedbackFab />
        </View>
        {AllowGoogleFit == null && Platform.OS === 'android' && (
          <ModalAllowGoogleFit
            show={showAllowGoogleFit}
            fetchData={() => setGoogleFit(true)}
            manualInput={manualInput}
          />
        )}
        {showUpdateWeeklychekin && (
          <ModalAddWeeklychekin
            show={showUpdateWeeklychekin}
            close={() => setShowUpdateWeeklychekin(false)}
          />
        )}
      </ImageBackground>
    );
  },
  (prevProps, nextProps) => {
    return (
      prevProps.navigation === nextProps.navigation &&
      prevProps.navigation.state?.params ===
        nextProps.navigation.state?.params &&
      true
    );
  },
);
export default HomeScreen;
export const styles = StyleSheet.create({
  headerTitle: {
    paddingLeft: scale(space_20),
  },
  title: {
    paddingTop: verticalScale(space_28),
    paddingLeft: scale(space_4),
    paddingBottom: verticalScale(space_16),
  },
  mapImg: {
    flex: 1,
    maxWidth: '100%',
    height: 'auto',
  },
  contentList: {
    height: verticalScale(space_20),
  },
  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: scale(space_8),
    height: verticalScale(space_40),
  },
  viewDropdown: {
    marginLeft: scale(space_4),
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
  },
  dopdownContent: {
    width: scale(120),
    left: 10,
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingVertical: verticalScale(space_16),
    paddingHorizontal: scale(space_16),
  },
  headerWeek: {
    flexDirection: 'row',
    width: verticalScale(space_80),
  },
});
