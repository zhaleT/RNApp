import React, {memo, useCallback, useState} from 'react';
import {StyleSheet, Text, View, TouchableOpacity, Platform} from 'react-native';
import {CustomButton, ModalMain} from '~/components';
import {scale, verticalScale} from '~/utils/styles';
import {Gstyles} from '~/style/Gstyles';
import {CheckBoxSvg, CheckBoxNoSvg} from '~/assets/icons';
import {Dropdown} from 'react-native-element-dropdown';
import {useSelector} from 'react-redux';
import {
  groupMasocycle,
  space_12,
  space_20,
  space_32,
  space_8,
} from '~/constants';
import {
  Exercise,
  GroupMasocycleProps,
  ItemStartWorkout,
} from '~/types/startWorkout';
import {getDatadb} from '~/services/sqllite/db';
import {table} from '~/services/supabase/tableName';

interface ReplaceExerciseProps {
  show: boolean;
  onPress: (
    exercise: ItemStartWorkout,
    groupId: string,
    repeat: boolean,
  ) => void;
  item: ItemStartWorkout;
  close: () => void;
}
const ReplaceExercise: React.FC<ReplaceExerciseProps> = memo(
  ({show, onPress, item, close}) => {
    const [check, setCheck] = useState(false);
    const [exerciseId, setExerciseId] = useState(item.exerciseId);
    const [groupId, setGroupId] = useState(
      groupMasocycle.find(p => p.label === item.group)?.value,
    );
    const [arrItemsEx, setArrItemsEx] = useState<GroupMasocycleProps[]>([]);
    const [exercisesAll, setExercisesAll] = useState<Exercise[]>([]);
    const handelData = useCallback(async () => {
      const data = (await getDatadb(
        `${table.Exercises_All}`,
        `WHERE "group" = "${
          groupMasocycle.find(p => p.value === groupId)?.label
        }"`,
      )) as Exercise[];
      if (Array.isArray(data) && data.length > 0) {
        setExercisesAll(data);
      }
    }, [groupId]);
    React.useEffect(() => {
      const groupName = groupMasocycle.find(p => p.value === groupId)?.label;
      if (exercisesAll.length > 0 && exercisesAll[0].group === groupName) {
        return;
      }
      handelData();
    }, [exercisesAll, groupId, handelData]);
    const userCustomExercises = useSelector(
      (state: any) => state.userCustomExercise.value,
    );
    React.useEffect(() => {
      let arrItems: GroupMasocycleProps[] = [];
      const exercisesItems = [...exercisesAll, ...userCustomExercises].filter(
        p => p.group === groupMasocycle.find(p => p.value === groupId)?.label,
      );
      exercisesItems?.forEach(element => {
        arrItems.push({
          value: element['id'],
          label: element['name'],
        });
      });
      if (!arrItems.find(p => p.value === exerciseId)) {
        setExerciseId(arrItems[0]?.value);
      }
      if (Array.isArray(arrItems) && arrItems.length > 0) {
        setArrItemsEx(arrItems);
      }
    }, [groupId, exercisesAll, userCustomExercises, exerciseId]);

    return (
      <ModalMain show={show}>
        <View style={styles.mainContainer}>
          <View>
            <View style={styles.container}>
              <Text style={Gstyles.txt_16_bold_Green_100}>Muscle group</Text>
            </View>
            <View style={styles.viewDropdown}>
              <Dropdown
                onChange={val => setGroupId(val.value)}
                data={groupMasocycle}
                labelField="label"
                valueField="value"
                value={groupMasocycle.find(p => p.value === groupId)}
                style={[Gstyles.dropdown, styles.dropdown]}
                itemTextStyle={Gstyles.txt_13_Gray_100}
                selectedTextStyle={Gstyles.txt_13_Gray_100}
                inputSearchStyle={Gstyles.txt_13_Gray_100}
                autoScroll={true}
                flatListProps={{
                  showsVerticalScrollIndicator: true,
                  persistentScrollbar: true,
                }}
              />
            </View>
          </View>

          <View>
            <View style={styles.container}>
              <Text style={Gstyles.txt_16_bold_Green_100}>Exercise</Text>
            </View>
            <View style={styles.viewDropdown}>
              <Dropdown
                onChange={val => setExerciseId(val.value)}
                data={arrItemsEx}
                labelField="label"
                valueField="value"
                value={arrItemsEx.find(p => p.value === exerciseId)}
                style={[Gstyles.dropdown, styles.dropdown]}
                itemTextStyle={Gstyles.txt_13_Gray_100}
                selectedTextStyle={Gstyles.txt_13_Gray_100}
                inputSearchStyle={Gstyles.txt_13_Gray_100}
                autoScroll={true}
                flatListProps={{
                  showsVerticalScrollIndicator: true,
                  persistentScrollbar: true,
                }}
                containerStyle={[
                  Gstyles.dropdownContent,
                  Platform.OS === 'android' && {
                    marginTop: verticalScale(space_8),
                  },
                ]}
              />
            </View>
          </View>

          <TouchableOpacity
            onPress={() => setCheck(!check)}
            style={styles.viewCheck}>
            {check ? <CheckBoxSvg size="20" /> : <CheckBoxNoSvg size="20" />}
            <Text style={[Gstyles.txt_13_Gray_100, styles.modalText]}>
              Repeat until the end of this mesocycle
            </Text>
          </TouchableOpacity>

          <View style={styles.viewBtn}>
            <CustomButton type="small-tertiary" text="Cancel" onPress={close} />
            <CustomButton
              type="small-primary"
              text="Replace"
              onPress={() => {
                const exercise = [...exercisesAll, ...userCustomExercises].find(
                  p => p.id === exerciseId,
                );
                onPress(exercise, groupId || '', check);
              }}
            />
          </View>
        </View>
      </ModalMain>
    );
  },
  arePropsEqual,
);

// Props comparison function
function arePropsEqual(
  prevProps: ReplaceExerciseProps,
  nextProps: ReplaceExerciseProps,
): boolean {
  return (
    prevProps.show === nextProps.show &&
    prevProps.item.exerciseId === nextProps.item.exerciseId &&
    prevProps.item.group === nextProps.item.group
  );
}

// Styles
const styles = StyleSheet.create({
  modalText: {
    textAlign: 'left',
    paddingBottom: verticalScale(space_32),
    paddingHorizontal: scale(space_12),
  },
  mainContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: scale(space_12),
    paddingVertical: verticalScale(space_12),
  },
  viewCheck: {
    flexDirection: 'row',
    marginTop: verticalScale(space_20),
    width: '100%',
    paddingHorizontal: scale(space_32),
  },
  viewBtn: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  viewDropdown: {
    width: '100%',
    marginTop: verticalScale(space_12),
  },
  dropdown: {
    width: verticalScale(300),
  },
  container: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    marginTop: verticalScale(space_20),
  },
});

ReplaceExercise.displayName = 'ReplaceExercise';
export default ReplaceExercise;
