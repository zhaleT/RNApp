import {StyleSheet, Text, View, TouchableOpacity} from 'react-native';
import React, {memo} from 'react';
import {Colors} from '~/style';
import {scale, verticalScale} from '~/utils/styles';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import {
  itemJointPainDEsc,
  itemWorkloadDEsc,
  space_8,
  space_12,
  space_4,
  space_16,
  space_40,
  itemJointPain,
  itemSoreness,
  itemPump,
  itemWorkload,
} from '~/constants';
import {Gstyles} from '~/style/Gstyles';
import {QuestionProps, ShowDescItemsProps} from '~/types/setsAndReps';
import {itemPumpDEsc, itemSorenessDEsc} from '~/functions';

const Items = memo<ShowDescItemsProps>(
  ({
    data,
    question,
    pain,
    sorenessQ,
    pumpRatingQ,
    workloadQ,
    removeEnter,
    showBtn,
    clickItem,
  }) => {
    return (
      <View style={[Gstyles.flexDirectionRow, Gstyles.viewCenter]}>
        {data &&
          data.length > 0 &&
          data?.map(item => {
            return (
              <TouchableOpacity
                key={Math.random() + ''}
                style={[
                  styles.viewItem,
                  (question === 1 &&
                    removeEnter(pain) === removeEnter(item.lable)) ||
                  (question === 2 &&
                    removeEnter(sorenessQ) === removeEnter(item.lable)) ||
                  (question === 3 &&
                    removeEnter(pumpRatingQ) === removeEnter(item.lable)) ||
                  (question === 4 &&
                    removeEnter(workloadQ) === removeEnter(item.lable))
                    ? {backgroundColor: Colors.BLUE_200}
                    : {},
                ]}
                onPress={() => showBtn && clickItem(question, item.lable)}>
                {item.lable.split('\n').map(itemTxt => {
                  return (
                    <Text
                      key={Math.random() + ''}
                      style={[
                        Gstyles.txt_11_400_Gray_100,
                        styles.textItem,
                        (question === 1 &&
                          removeEnter(pain) == removeEnter(item.lable)) ||
                        (question === 2 &&
                          removeEnter(sorenessQ) === removeEnter(item.lable)) ||
                        (question === 3 &&
                          removeEnter(pumpRatingQ) ===
                            removeEnter(item.lable)) ||
                        (question === 4 &&
                          removeEnter(workloadQ) === removeEnter(item.lable))
                          ? {color: Colors.WHITE}
                          : {},
                      ]}>
                      {itemTxt}
                    </Text>
                  );
                })}
              </TouchableOpacity>
            );
          })}
      </View>
    );
  },
  (prevProps, nextProps) =>
    prevProps.pain === nextProps.pain &&
    prevProps.sorenessQ === nextProps.sorenessQ &&
    prevProps.pumpRatingQ === nextProps.pumpRatingQ &&
    prevProps.workloadQ === nextProps.workloadQ &&
    prevProps.removeEnter === nextProps.removeEnter &&
    prevProps.question === nextProps.question &&
    prevProps.data === nextProps.data &&
    prevProps.showBtn === nextProps.showBtn &&
    prevProps.clickItem === nextProps.clickItem,
);
const FeedbackExerciseQuestion = memo<QuestionProps>(
  ({
    header,
    text,
    type,
    setShowDesc,
    removeEnter,
    clickItem,
    pain,
    sorenessQ,
    pumpRatingQ,
    workloadQ,
    showBtn,
    group,
  }) => {
    return (
      <View
        key={Math.random() + ''}
        style={[
          header === 'Joint Pain'
            ? {}
            : {
                marginBottom: verticalScale(space_16),
              },
        ]}>
        <View style={Gstyles.flexDirectionRow}>
          <Text style={[Gstyles.txt_16_bold_Green_100, styles.textHeader]}>
            {header}
          </Text>
          <SimpleLineIcons
            name={'question'}
            color={Colors.GRAY_100}
            size={16}
            style={{paddingTop: verticalScale(2)}}
            onPress={() =>
              setShowDesc &&
              setShowDesc({
                show: true,
                typeDesc: type,
                title:
                  type === 1
                    ? 'Joint pain'
                    : type === 2
                    ? 'Soreness'
                    : type === 3
                    ? 'Pump ratings'
                    : type === 4
                    ? 'Workload ratings'
                    : '',
                data:
                  type === 1
                    ? itemJointPainDEsc
                    : type === 2
                    ? itemSorenessDEsc(group)
                    : type === 3
                    ? itemPumpDEsc(group)
                    : type === 4
                    ? itemWorkloadDEsc
                    : [],
              })
            }
          />
        </View>
        <View>
          <Text style={[Gstyles.txt_13_Gray_200, styles.text]}>{text}</Text>
        </View>
        <View>
          <Items
            data={
              type === 1
                ? itemJointPain
                : type === 2
                ? itemSoreness
                : type === 3
                ? itemPump
                : itemWorkload
            }
            question={type}
            pain={pain}
            sorenessQ={sorenessQ}
            pumpRatingQ={pumpRatingQ}
            workloadQ={workloadQ}
            removeEnter={removeEnter}
            clickItem={clickItem}
            showBtn={showBtn}
          />
        </View>
      </View>
    );
  },
  (prevProps, nextProps) =>
    prevProps.header === nextProps.header &&
    prevProps.text === nextProps.text &&
    prevProps.type === nextProps.type &&
    prevProps.setShowDesc === nextProps.setShowDesc,
);

export default FeedbackExerciseQuestion;

const styles = StyleSheet.create({
  textHeader: {
    textAlign: 'justify',
    paddingHorizontal: scale(space_8),
    paddingBottom: verticalScale(space_4),
  },
  text: {
    textAlign: 'justify',
    paddingBottom: verticalScale(space_16),
    paddingLeft: scale(space_8),
  },
  textItem: {
    textAlign: 'justify',
    lineHeight: verticalScale(space_16),
  },
  viewItem: {
    borderRadius: 5,
    paddingHorizontal: scale(space_4),
    backgroundColor: Colors.GRAY_900,
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    marginBottom: verticalScale(space_16),
    width: scale(83),
    height: verticalScale(space_40),
    marginHorizontal: scale(space_4),
    borderColor: Colors.BLUE_100,
    borderWidth: 0.5,
  },
});
