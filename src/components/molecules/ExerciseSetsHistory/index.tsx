import React, {memo, useMemo} from 'react';
import {View, StyleSheet, Text, FlatList, TouchableOpacity} from 'react-native';
import {scale, verticalScale} from '~/utils/styles';
import {space_12, space_16, space_20, space_4, space_8} from '~/constants';
import {Gstyles} from '~/style/Gstyles';
import {ExerciseSetsHistoryProps} from '~/types/setsAndReps';
import {Colors} from '~/style';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {SkipSetsSvg, TargetSvg} from '~/assets/icons';

const SetItem = memo(
  ({
    itemS,
    index,
    isSelected,
    mu,
  }: {
    itemS: any;
    index: number;
    isSelected: boolean | 0 | null | undefined;
    mu: string;
  }) => {
    return (
      <View style={styles.main}>
        <View style={styles.txtContent}>
          <View style={Gstyles.flexDirectionRow}>
            <Text
              style={[
                Gstyles.txt_12_Gray_600,
                isSelected ? {color: Colors.GRAY_400} : {},
                {
                  paddingLeft: scale(space_12),
                  paddingRight: scale(space_8),
                },
              ]}>
              {index + 1}{' '}
            </Text>
            {itemS.skip ? (
              <View style={{top: verticalScale(2)}}>
                <SkipSetsSvg
                  color={!isSelected ? Colors.GRAY_400 : '#191919'}
                />
              </View>
            ) : (
              <SetItemContent itemS={itemS} isSelected={isSelected} mu={mu} />
            )}
          </View>

          {!itemS.skip && <SetNotes itemS={itemS} isSelected={isSelected} />}
        </View>
      </View>
    );
  },
);

// کامپوننت برای نمایش اطلاعات اصلی Set
const SetItemContent = memo(
  ({
    itemS,
    isSelected,
    mu,
  }: {
    itemS: any;
    isSelected: boolean | 0 | null | undefined;
    mu: string;
  }) => {
    if (
      !(itemS?.weight || itemS?.reps || itemS?.weightOffer || itemS?.repsOffer)
    ) {
      return null;
    }

    // محاسبه وزن
    const weight = useMemo(() => {
      if (itemS?.weight) {
        return mu === '1'
          ? Number((Number(itemS?.weight) / 2.20462).toFixed(2))
          : Number(itemS?.weight) || '';
      } else {
        return mu === '1'
          ? Number((Number(itemS?.weightOffer) / 2.20462).toFixed(2))
          : Number(itemS?.weightOffer) || '';
      }
    }, [itemS.weight, itemS.weightOffer, mu]);

    return (
      <>
        <Text
          style={[
            Gstyles.txt_13_bold_Gray_600,
            styles.MainText,
            isSelected ? {color: Colors.GRAY_100} : {},
          ]}>
          {'  '}
          {weight}
        </Text>

        <Text
          style={[
            Gstyles.txt_10_Gray_600,
            styles.textDetails,
            isSelected ? {color: Colors.GRAY_300} : {},
          ]}>
          {mu === '1' ? 'kg' : 'lbs'}
        </Text>

        {(itemS?.reps || itemS?.repsOffer) && (
          <SetRepsInfo itemS={itemS} isSelected={isSelected} />
        )}

        {itemS.repsOffer != null &&
          itemS.repsOffer !== '' &&
          itemS?.endTime !== null && (
            <SetIndicator itemS={itemS} isSelected={isSelected} />
          )}
      </>
    );
  },
);

// کامپوننت برای نمایش تعداد تکرارها
const SetRepsInfo = memo(
  ({
    itemS,
    isSelected,
  }: {
    itemS: any;
    isSelected: boolean | 0 | null | undefined;
  }) => {
    return (
      <>
        <Text
          style={[
            Gstyles.txt_13_bold_Gray_600,
            styles.MainText,
            isSelected ? {color: Colors.GRAY_100} : {},
          ]}>
          {' '}
          x{' '}
        </Text>

        <Text
          style={[
            Gstyles.txt_13_bold_Gray_600,
            styles.MainText,
            isSelected ? {color: Colors.GRAY_100} : {},
          ]}>
          {itemS?.reps ? Number(itemS?.reps) : Number(itemS?.repsOffer)}
        </Text>

        {itemS.setType > 0 && (
          <Text style={styles.txtSetType}>
            {itemS.setType === 1 ? 'M' : itemS.setType === 2 ? 'MM' : ''}
          </Text>
        )}

        <Text
          style={[
            Gstyles.txt_10_Gray_600,
            styles.textDetails,
            isSelected ? {color: Colors.GRAY_300} : {},
          ]}>
          reps
        </Text>
      </>
    );
  },
);

// کامپوننت برای نمایش یادداشت‌ها
const SetNotes = memo(
  ({
    itemS,
    isSelected,
  }: {
    itemS: any;
    isSelected: boolean | 0 | null | undefined;
  }) => {
    if (!(itemS?.notes || itemS?.injuries) || itemS?.endTime === null) {
      return null;
    }

    return (
      <View style={{width: '100%'}}>
        {itemS?.notes && (
          <Text
            style={[
              Gstyles.txt_13_Gray_600,
              styles.setComment,
              isSelected ? {color: Colors.GRAY_100} : {},
            ]}>
            {itemS.notes}
          </Text>
        )}

        {itemS?.injuries && (
          <Text
            style={[
              Gstyles.txt_10_Gray_600,
              styles.setInjury,
              isSelected ? {color: Colors.RED_500} : {},
            ]}>
            {itemS.injuries}
          </Text>
        )}
      </View>
    );
  },
);

// کامپوننت برای نمایش نشانگر (فلش‌ها)
const SetIndicator = memo(
  ({
    itemS,
    isSelected,
  }: {
    itemS: any;
    isSelected: boolean | 0 | null | undefined;
  }) => {
    return (
      <View style={{marginLeft: scale(space_16)}}>
        {itemS.reps && Number(itemS.reps) > Number(itemS.repsOffer) ? (
          <AntDesign
            name="arrowup"
            color={isSelected ? Colors.GREEN_500 : Colors.GRAY_600}
          />
        ) : itemS.reps && Number(itemS.reps) < Number(itemS.repsOffer) ? (
          <AntDesign
            name="arrowdown"
            color={isSelected ? Colors.RED_500 : Colors.GRAY_600}
          />
        ) : Number(itemS.reps) === Number(itemS.repsOffer) ? (
          <TargetSvg color={isSelected ? Colors.GRAY_300 : Colors.GRAY_600} />
        ) : null}
      </View>
    );
  },
);
const ExerciseSetsHistory: React.FC<ExerciseSetsHistoryProps> = memo(
  ({itemExercise, mu, indexSelected, clickFeedback, weight}) => {
    return (
      <View style={styles.container}>
        <View style={styles.mainTitle}>
          <Text style={Gstyles.txt_14_Gray_100}>
            {itemExercise.mesocycleName}
          </Text>
          <Text style={Gstyles.txt_14_Gray_100}>{itemExercise.weekInfo}</Text>
        </View>
        <View style={Gstyles.shadowL1T1}>
          <View style={styles.viewTitile}>
            <Text style={[Gstyles.txt_13_Gray_600]}>
              {itemExercise?.bodyweight === 8 ||
              itemExercise?.bodyweight === 6 ||
              itemExercise?.bodyweight === 9
                ? itemExercise.bodyweight === 8 || itemExercise.bodyweight === 9
                  ? 'Bodyweight'
                  : `Assistant machine @${
                      mu === '1'
                        ? (Number(weight) / 2.20462).toFixed(2).toString()
                        : weight
                    } ${mu === '1' ? 'kg' : 'lbs'}`
                : ''}
            </Text>
            <TouchableOpacity
              onPress={() => clickFeedback(itemExercise, false)}>
              <Text style={[Gstyles.txt_13_Gray_600, {color: Colors.GRAY_200}]}>
                Feedback
              </Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={itemExercise.sortedSets}
            keyExtractor={(itemS, indexS) => `${itemExercise.id}-set-${indexS}`}
            renderItem={({item: itemS, index: indexS}) => {
              const isSelected =
                indexSelected === indexS ||
                (indexSelected &&
                  indexSelected > indexS &&
                  (itemS.sortedSets || []).length - 1 === indexS);

              return (
                <SetItem
                  itemS={itemS}
                  index={indexS}
                  isSelected={isSelected}
                  mu={mu}
                />
              );
            }}
          />
        </View>
      </View>
    );
  },
  (prevProps, nextProps) =>
    prevProps.itemExercise.id === nextProps.itemExercise.id &&
    prevProps.indexSelected === nextProps.indexSelected &&
    prevProps.mu === nextProps.mu,
);
export default ExerciseSetsHistory;

const styles = StyleSheet.create({
  main: {
    // paddingHorizontal: scale(space_12),
    paddingVertical: verticalScale(space_12),
  },
  txtContent: {
    width: '90%',
  },
  textDetails: {
    alignSelf: 'center',
  },
  MainText: {
    paddingLeft: scale(space_4),
  },
  txtSetType: {
    ...Gstyles.txt_8_Gray_400,
    top: -6,
  },
  setInjury: {
    paddingLeft: scale(space_20),
  },
  setComment: {
    paddingLeft: scale(space_20),
  },
  mainTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: verticalScale(space_4),
    width: '100%',
  },
  container: {
    marginHorizontal: scale(space_20),
    marginBottom: verticalScale(space_12),
  },
  viewTitile: {
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: scale(space_12),
    paddingVertical: verticalScale(space_12),
  },
});
