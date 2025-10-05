import {StyleSheet, View} from 'react-native';
import React, {memo, useCallback, useMemo, useState} from 'react';
import {scale, verticalScale} from '~/utils/styles';
import {space_12, space_20, space_4, space_40, space_8} from '~/constants';
import {ModalMain, CustomButton} from '~/components';
import {Colors} from '~/style';
import {FilterExercisesProps} from '~/types/exercise';
import FilterExercisesItem from '../FilterExercisesItem';

const FilterExercises: React.FC<FilterExercisesProps> = memo(
  ({show, close, apply, group, author, type, clearItems}) => {
    const [groupEx, setGroupEx] = useState(group);
    const [authorEx, setAuthorEx] = useState(author);
    const [typeEx, setTypeEx] = useState(type);

    const clear = useCallback(() => {
      setGroupEx('');
      setAuthorEx('');
      setTypeEx('');
      clearItems();
      close();
    }, [clearItems, close]);
    const muscleGroups = useMemo(
      () => [
        ['Chest', 'Back', 'Triceps', 'Bicep'],
        ['Forearms', 'Shoulders', 'Quads', 'Glutes'],
        ['Hamstrings', 'Calves', 'Traps', 'Abs'],
      ],
      [],
    );

    const authors = useMemo(() => [['Sculp', 'Custom']], []);

    const exerciseTypes = useMemo(
      () => [
        ['Barbell', 'Bodyweight loadable', 'Bodyweight'],
        ['Cable', 'Dumbbell', 'Freemotion'],
        ['Machine', 'Machine assistance', 'Smith Machine'],
      ],
      [],
    );
    const checkDisabled = useMemo(() => {
      return groupEx === '' && authorEx === '' && typeEx === '';
    }, [authorEx, groupEx, typeEx]);

    return (
      <ModalMain show={show} marginBottom={-5}>
        <View style={[styles.modalContainer]}>
          <FilterExercisesItem
            header="Muscle groups"
            items={muscleGroups}
            itemEx={groupEx}
            onPress={setGroupEx}
          />
          <FilterExercisesItem
            header="Author"
            items={authors}
            itemEx={authorEx}
            onPress={setAuthorEx}
          />
          <FilterExercisesItem
            header="Exercise types"
            items={exerciseTypes}
            itemEx={typeEx}
            onPress={setTypeEx}
          />

          <View style={styles.viewBtn}>
            <CustomButton
              type="medium-tertiary"
              text="Clear"
              onPress={clear}
              textStyle={{color: Colors.RED_500}}
            />
            <CustomButton
              type={checkDisabled ? 'small-disabled' : 'medium-primary'}
              text="Apply"
              onPress={() => !checkDisabled && apply(groupEx, authorEx, typeEx)}
              disabled={checkDisabled}
            />
          </View>
        </View>
      </ModalMain>
    );
  },
  (prevProps, nextProps) => {
    const areEqual =
      prevProps.show === nextProps.show &&
      prevProps.group === nextProps.group &&
      prevProps.author === nextProps.author &&
      prevProps.type === nextProps.type;

    console.log('Props comparison:', areEqual);
    return areEqual;
  },
);

export default FilterExercises;

const styles = StyleSheet.create({
  modalContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: scale(space_20),
    paddingVertical: verticalScale(space_20),
  },
  viewDate: {
    flexDirection: 'column',
    width: '90%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  picker: {backgroundColor: Colors.WHITE, width: '100%'},
  viewBtnTime: {
    flexDirection: 'row',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'space-around',
    marginTop: verticalScale(space_20),
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginTop: verticalScale(space_12),
    flexDirection: 'row',
  },
  viewItem: {
    borderRadius: 5,
    paddingHorizontal: scale(space_12),
    backgroundColor: Colors.GRAY_900,
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    marginBottom: verticalScale(space_8),
    height: verticalScale(space_40),
    marginHorizontal: scale(space_4),
    borderColor: Colors.BLUE_100,
    borderWidth: 0.5,
  },
  viewBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    width: '100%',
    marginVertical: verticalScale(space_8),
  },
  txtError: {
    marginLeft: scale(space_8),
    width: '80%',
    textAlign: 'justify',
  },
});
