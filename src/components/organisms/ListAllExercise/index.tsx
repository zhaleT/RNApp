import {View, FlatList, StyleSheet} from 'react-native';
import React, {memo, useCallback} from 'react';
import {scale, verticalScale} from '~/utils/styles';
import {Gstyles} from '~/style/Gstyles';
import {CustomButton, Exercise} from '~/components';
import {heightSize, space_12, space_68, space_8, space_80} from '~/constants';
import {FilterExerciseProps, Exercise as ExerciseProps} from '~/types/exercise';
import {userCustomExerciseModel} from '~/store/userCustomExercise/userCustomExerciseSlice';

const ListAllExercise: React.FC<FilterExerciseProps> = memo(
  ({data, setBlur, selectItems, items, showDateit, customExercise}) => {
    const onPress = useCallback(
      async (item: userCustomExerciseModel | ExerciseProps) => {
        selectItems(item);
      },
      [selectItems],
    );

    const handleScroll = event => {
      if (event.nativeEvent.contentOffset.y <= 0) {
        setBlur(false);
      } else {
        setBlur(true);
      }
    };
    const footer = React.useMemo(() => {
      return (
        <View style={styles.viewBtn}>
          <CustomButton
            type={'xlarge-tertiary'}
            text={'Create custom exercise'}
            onPress={customExercise}
          />
        </View>
      );
    }, [customExercise]);
    return (
      <View
        style={[Gstyles.CenterContent, {paddingTop: verticalScale(space_12)}]}>
        <FlatList
          contentContainerStyle={[styles.viewFl, {paddingBottom: heightSize}]}
          contentInset={{bottom: verticalScale(100)}}
          data={data}
          // initialNumToRender={10}
          onScroll={handleScroll}
          renderItem={({
            item,
            index,
          }: {
            item: userCustomExerciseModel | ExerciseProps;
            index: number;
          }) => {
            return (
              <Exercise
                key={item.id || `exercise-${index}`} // Remove `key` here to avoid duplication
                exercise={item as ExerciseProps}
                isActive={items.find(p => p.id === item?.id) ? true : false}
                onPress={() => onPress(item)}
                showSet={false}
                showGroup={true}
                showIconDetail={true}
                showMenu={false}
                showDateit={itemVal => showDateit(itemVal)}
              />
            );
          }}
          getItemLayout={(data, index) => ({
            length: verticalScale(space_68),
            offset: verticalScale(space_68) * index,
            index,
          })}
          keyExtractor={item => item?.id + ''}
          ListFooterComponent={footer}
        />
      </View>
    );
  },
  (prevProps, nextProps) =>
    prevProps.data === nextProps.data &&
    prevProps.items === nextProps.items &&
    prevProps.showDateit === nextProps.showDateit &&
    prevProps.customExercise === nextProps.customExercise,
);
const styles = StyleSheet.create({
  viewFl: {
    paddingTop: verticalScale(space_80 + space_8),
    // height: '100%',
  },
  viewBtn: {
    paddingHorizontal: scale(space_8),
    paddingVertical: verticalScale(space_8),
  },
});
export default ListAllExercise;
