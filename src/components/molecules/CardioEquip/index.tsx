import React, {useEffect, useState} from 'react';
import {View, FlatList} from 'react-native';
import {CardioEquipItem} from '~/components';
import {space_4} from '~/constants';
import {getDatadb} from '~/services/sqllite/db';
import {table} from '~/services/supabase/tableName';
import {Exercise} from '~/types/setsAndReps';
import {scale} from '~/utils/styles';

export interface CardioEquipProps {
  selected?: Exercise | null;
  onPress: (item: Exercise | null) => void;
}
const CardioEquip: React.FC<CardioEquipProps> = React.memo(
  ({selected, onPress}: CardioEquipProps) => {
    const [filteredData, setFilteredData] = useState<Exercise[]>([]);

    const filterCardio = async () => {
      const data = await getDatadb(
        `${table.Exercises_All}`,
        'WHERE "targetMuscleGroup" = "Cardio"',
      );
      if (Array.isArray(data)) {
        setFilteredData(data);
      }
    };
    useEffect(() => {
      if (filteredData?.length > 0) {
        return;
      }
      filterCardio();
    }, [filteredData?.length]);
    return (
      <View style={{paddingHorizontal: scale(space_4)}}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={filteredData}
          renderItem={({item}) => {
            return (
              <CardioEquipItem
                key={Math.random() + ''}
                item={item}
                selected={selected}
                onPress={onPress}
              />
            );
          }}
        />
      </View>
    );
  },
  (prevProps, nextProps) =>
    prevProps.selected === nextProps.selected &&
    prevProps.onPress === nextProps.onPress,
);
export default React.memo(CardioEquip);
