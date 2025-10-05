import {FlatList, StyleSheet, Text, View} from 'react-native';
import React, {memo, useCallback, useState} from 'react';
import {scale, verticalScale} from '~/utils/styles';
import {space_12, space_4, space_40, space_8} from '~/constants';
import {Colors} from '~/style';
import {Gstyles} from '~/style/Gstyles';
import {TouchableOpacity} from 'react-native';
import {FilterExerciseItemProps} from '~/types/exercise';

const FilterExercisesItem: React.FC<FilterExerciseItemProps> = memo(
  ({header, items, itemEx, onPress}) => {
    const renderInnerItem = useCallback(
      ({item}: {item: string}) => {
        const isSelected = itemEx === item;

        return (
          <TouchableOpacity
            key={`${header}-${item}`}
            style={[
              styles.viewItem,
              isSelected ? {backgroundColor: Colors.BLUE_200} : {},
            ]}
            onPress={() => {
              onPress(item);
            }}>
            <Text
              style={[
                Gstyles.txt_13_400_Gray_100,
                isSelected ? {color: Colors.WHITE} : {},
              ]}>
              {item}
            </Text>
          </TouchableOpacity>
        );
      },
      [itemEx, header, onPress],
    );

    const renderOuterItem = useCallback(
      ({item: outerItem, index: outerIndex}) => (
        <FlatList
          key={`${header}-${outerIndex}`}
          data={outerItem}
          horizontal
          keyExtractor={item => `${header}-${item}`}
          renderItem={renderInnerItem}
          extraData={itemEx}
        />
      ),
      [header, renderInnerItem, itemEx],
    );

    return (
      <>
        <View style={styles.header}>
          <Text style={Gstyles.headerGray_100}>{header}</Text>
        </View>
        <View style={styles.header}>
          <FlatList
            data={items}
            keyExtractor={(_, index) => `${header}-outer-${index}`}
            renderItem={renderOuterItem}
          />
        </View>
      </>
    );
  },
  (prevProps, nextProps) =>
    prevProps.header === nextProps.header &&
    JSON.stringify(prevProps.items) === JSON.stringify(nextProps.items) &&
    prevProps.itemEx === nextProps.itemEx &&
    prevProps.onPress === nextProps.onPress,
);

export default FilterExercisesItem;

const styles = StyleSheet.create({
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
});
