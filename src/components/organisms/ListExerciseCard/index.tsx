import {View} from 'react-native';
import React, {memo} from 'react';
import {ShowExerciseCard, ScrollViewBlur} from '~/components';
import {ListExerciseCardProps} from '~/types/previewWorkout';

const ListExerciseCard: React.FC<ListExerciseCardProps> = memo(
  ({exercises, setBlur, paddinBottom}) => {
    return (
      <ScrollViewBlur setBlur={setBlur} paddinBottom={paddinBottom}>
        {exercises &&
          exercises.map(exercise => {
            return (
              <View key={Math.random()}>
                <ShowExerciseCard exercise={exercise} />
              </View>
            );
          })}
      </ScrollViewBlur>
    );
  },
  (prevProps, nextProps) =>
    prevProps.setBlur === nextProps.setBlur &&
    prevProps.exercises === nextProps.exercises &&
    prevProps.paddinBottom === nextProps.paddinBottom,
);
export default ListExerciseCard;
