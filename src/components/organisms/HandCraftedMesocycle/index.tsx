import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Platform,
  ScrollView,
  FlatList,
} from 'react-native';
import React, {useState} from 'react';
import {Gstyles} from '~/style/Gstyles';
import {useSelector} from 'react-redux';
import {Colors} from '~/style';
import {Dropdown} from 'react-native-element-dropdown';
import {
  daysMasocycle,
  space_12,
  space_16,
  space_20,
  space_24,
  space_4,
  space_40,
  space_48,
  space_64,
  space_8,
} from '~/constants';
import {scale, verticalScale} from '~/utils/styles';
import CustomButton from '~/components/atoms/CustomButton';

interface Props {
  updateItemsHandCrafted: any;
  workoutPlansM: any;
  workoutPlansW: any;
}
export default function HandCraftedMesocycle(props: Props) {
  const [presentItems, setPresentItems] = useState([]);
  const [perWeekStyleItems, setPerWeekStyleItems] = useState([]);
  const [selectedPerWeekItem, setSelectedPerWeekItem] = useState('');
  const [perWeekStyleItem, setPerWeekStyleItem] = useState('');
  const [selectedDayItem, setSelectedDayItem] = useState(
    daysMasocycle[1].value,
  );

  const {sex} = useSelector((state: any) => state.user.value);
  React.useEffect(() => {
    if (props.workoutPlansW?.length > 0 && props.workoutPlansM?.length > 0) {
      const itemGroups =
        sex == 1
          ? props.workoutPlansW.filter(
              (elem, index, arr) =>
                arr.findIndex(e => e.workoutperweek === elem.workoutperweek) ===
                index,
            )
          : props.workoutPlansM.filter(
              (elem, index, arr) =>
                arr.findIndex(e => e.workoutperweek === elem.workoutperweek) ===
                index,
            );
      setPresentItems(itemGroups.filter(p => p.workoutperweek));
    }
  }, []);

  const selectWorkoutPreWeek = React.useCallback(
    async item => {
      if (props.workoutPlansW.length > 0 && props.workoutPlansM.length > 0) {
        const itemGroupsPerWeekStyle =
          sex == 1
            ? props.workoutPlansW
                .filter(elem => elem.workoutperweek == item.workoutperweek)
                .filter(
                  (elem, index, arr) =>
                    arr.findIndex(
                      e => e.titleofmesocycle === elem.titleofmesocycle,
                    ) === index,
                )
                .sort((a, b) => b.titleofmesocycle - a.titleofmesocycle)
            : props.workoutPlansM
                .filter(elem => elem.workoutperweek == item.workoutperweek)
                .filter(
                  (elem, index, arr) =>
                    arr.findIndex(
                      e => e.titleofmesocycle === elem.titleofmesocycle,
                    ) === index,
                )
                .sort((a, b) => b.titleofmesocycle - a.titleofmesocycle);
        const itemsPerWeekStyle = itemGroupsPerWeekStyle.map((item, index) => {
          return {
            value: index + 1,
            label: item.titleofmesocycle,
          };
        });
        setPerWeekStyleItems(itemsPerWeekStyle);
        setSelectedPerWeekItem(item.workoutperweek);
      }
    },
    [sex],
  );
  const itemsPerweek = React.useMemo(() => {
    return (
      <View style={Gstyles.flexDirectionRow}>
        {presentItems.map(data => {
          return (
            <TouchableOpacity
              key={Math.random() + ''}
              style={[
                styles.viewItem,
                selectedPerWeekItem == data.workoutperweek && {
                  backgroundColor: Colors.BLUE_200,
                },
              ]}
              onPress={() => {
                selectWorkoutPreWeek(data);
                setPerWeekStyleItem('');
              }}>
              <Text
                style={[
                  Gstyles.txt_12_400_Gray_100,
                  selectedPerWeekItem == data.workoutperweek && {
                    color: Colors.WHITE,
                  },
                ]}>
                {data.workoutperweek}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    );
  }, [presentItems, selectWorkoutPreWeek, selectedPerWeekItem]);
  const itemsEmphasis = React.useMemo(() => {
    return (
      <View style={{}}>
        <FlatList
          data={perWeekStyleItems}
          numColumns={2}
          renderItem={({item}) => {
            return (
              <TouchableOpacity
                key={Math.random() + ''}
                style={[
                  styles.viewItemEmphasis,
                  perWeekStyleItem == item.label && {
                    backgroundColor: Colors.BLUE_200,
                  },
                ]}
                onPress={() => {
                  if (perWeekStyleItem == item.label) setPerWeekStyleItem('');
                  else setPerWeekStyleItem(item.label);
                }}>
                <Text
                  style={[
                    Gstyles.txt_11_Bold_Gray_100,
                    perWeekStyleItem == item.label && {
                      color: Colors.WHITE,
                    },
                  ]}>
                  {item.label}
                </Text>
              </TouchableOpacity>
            );
          }}
        />
      </View>
    );
  }, [perWeekStyleItem, perWeekStyleItems]);
  const checkDisable = () => {
    if (selectedPerWeekItem == '' || perWeekStyleItem == '') return true;
    return false;
  };
  return (
    <View style={styles.viewPresetMesocycle}>
      <View style={styles.viewPresetMesocycleContent}>
        <ScrollView>
          <Text style={[Gstyles.txt_16_bold_Green_100]}>
            Hand Crafted Mesocycle
          </Text>
          <Text style={[Gstyles.txt_13_Gray_200, styles.text]}>
            Hand-crafted present that you can modify to your liking.
          </Text>
          <View style={styles.main}>
            <Text style={[styles.txtHeaderDrop, Gstyles.txt_13_Gray_200]}>
              What day of the week will you start your meso?
            </Text>
            <View style={[styles.viewDropdown]}>
              <Dropdown
                onChange={val => {
                  setSelectedDayItem(val.value);
                }}
                data={daysMasocycle.filter(p => p.value != '0')}
                labelField="label"
                valueField="value"
                value={selectedDayItem}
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
              />
            </View>
            <Text style={[styles.txtHeaderDrop1, Gstyles.txt_13_Gray_200]}>
              Workouts per week
            </Text>
            {itemsPerweek}
            <Text style={[styles.txtHeaderDrop1, Gstyles.txt_13_Gray_200]}>
              Emphasis
            </Text>
            {itemsEmphasis}
          </View>
        </ScrollView>
      </View>
      <View style={styles.viewBtn}>
        <CustomButton
          type={checkDisable() ? 'medium-disabled' : 'medium-primary'}
          text="continue"
          disabled={checkDisable()}
          onPressClick={false}
          onPress={() => {
            props.updateItemsHandCrafted({
              selectedPerWeekItem,
              perWeekStyleItem,
              selectedDayItem,
            });
          }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  main: {
    marginLeft: scale(space_12),
  },
  txtHeaderDrop: {
    marginTop: verticalScale(space_16),
  },
  viewDropdown: {
    marginTop: verticalScale(space_8),
  },
  txtHeaderDrop1: {
    marginTop: verticalScale(space_20),
  },
  viewItem: {
    borderRadius: 5,
    paddingHorizontal: scale(space_12),
    backgroundColor: Colors.GRAY_900,
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    width: scale(space_48),
    height: verticalScale(space_40),
    marginHorizontal: scale(space_4),
    borderColor: Colors.BLUE_100,
    borderWidth: 0.5,
    marginTop: verticalScale(space_12),
  },
  text: {
    top: verticalScale(space_8),
    marginBottom: verticalScale(space_24),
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
    marginBottom: verticalScale(space_64),
  },
  viewItemEmphasis: {
    borderRadius: 5,
    paddingHorizontal: scale(space_12),
    backgroundColor: Colors.GRAY_900,
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    height: verticalScale(space_40),
    marginHorizontal: scale(space_4),
    borderColor: Colors.BLUE_100,
    borderWidth: 0.5,
    marginTop: verticalScale(space_12),
    width: '47%',
  },
  viewBtn: {
    position: 'absolute',
    bottom: verticalScale(space_12),
    right: -5,
  },
});
