import {StyleSheet, Text, View, TouchableOpacity, Platform} from 'react-native';
import React, {memo, useCallback, useState} from 'react';
import {CustomButton, ModalMain} from '~/components';
import {Colors} from '~/style';
import {space_12, space_16, space_4, space_8} from '~/constants';
import {Gstyles} from '~/style/Gstyles';
import {scale, verticalScale} from '~/utils/styles';
import {PaginateOneSvg, PaginateTwoSvg} from '~/assets/icons';
import {ProgressionProps} from '~/types/mesocycle';

interface Props {
  show: boolean;
  close: () => void;
  setProgressions: (val: ProgressionProps[]) => void;
  progressionsItem: ProgressionProps[];
}
const ViewItem = memo(
  ({
    group,
    setNewProgressions,
    newProgressions,
  }: {
    group: ProgressionProps;
    setNewProgressions: (val: ProgressionProps[]) => void;
    newProgressions: ProgressionProps[];
  }) => {
    const changeProgressions = useCallback(
      (groupP: ProgressionProps, primary: boolean) => {
        let items = newProgressions.map(item => {
          if (item.group === groupP.group) {
            item.primary = primary;
          }
          return item;
        });
        setNewProgressions(items);
      },
      [newProgressions, setNewProgressions],
    );

    return (
      <View key={Math.random() + ''} style={styles.main}>
        <Text style={[Gstyles.txt_13_bold_Green_100]}>{group.group}</Text>
        <View style={Gstyles.flexDirectionRow}>
          <TouchableOpacity
            onPress={() => changeProgressions(group, true)}
            style={[
              styles.viewPrimary,
              group.primary
                ? {backgroundColor: Colors.BLUE_200}
                : {backgroundColor: Colors.GRAY_900},
            ]}>
            <PaginateOneSvg />
            <Text
              style={[
                styles.txtItem,
                group.primary ? {color: Colors.WHITE} : {},
              ]}>
              primary
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => changeProgressions(group, false)}
            style={[
              styles.viewSecondary,
              !group.primary
                ? {backgroundColor: Colors.BLUE_200}
                : {backgroundColor: Colors.GRAY_900},
            ]}>
            <PaginateTwoSvg />
            <Text
              style={[styles.txtItem, !group.primary && {color: Colors.WHITE}]}>
              secondary
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  },
);
const ProgressionsMasocycle: React.FC<Props> = memo(
  ({show, close, setProgressions, progressionsItem}: Props) => {
    const [newProgressions, setNewProgressions] =
      useState<ProgressionProps[]>(progressionsItem);

    return (
      <ModalMain
        show={show}
        backgroundClick={close}
        marginBottom={Platform.OS === 'android' ? verticalScale(20) : 1}>
        <View style={styles.content}>
          <Text style={[Gstyles.txt_16_bold_Green_100, styles.txtHeader]}>
            Muscle group progressions
          </Text>
          {newProgressions.map(item => {
            return (
              <ViewItem
                group={item}
                setNewProgressions={setNewProgressions}
                newProgressions={newProgressions}
              />
            );
          })}
          <Text style={[Gstyles.flexDirectionRow, styles.txtDesc]}>
            <Text style={Gstyles.txt_13_bold_Gray_100}>Primary muscles </Text>
            <Text style={Gstyles.txt_13_Gray_100}>
              - will progress based on your feedback to maximize growth, adding
              sets as needed. This optimizes gains but increases workout time
              and effort.
            </Text>
          </Text>
          <Text style={[Gstyles.flexDirectionRow, styles.txtDesc1]}>
            <Text style={Gstyles.txt_13_bold_Gray_100}>Secondary muscles </Text>
            <Text style={Gstyles.txt_13_Gray_100}>
              - will progress to maintain or slightly increase size and enhance
              strength, without maximal growth. This keeps size stable or allows
              modest growth, preventing interference with primary muscles and
              reducing overall fatigue and session length.
            </Text>
          </Text>
          <View style={styles.viewBtn}>
            <CustomButton
              type={'small-tertiary'}
              text="Cancel"
              onPress={close}
            />
            <View style={{width: scale(10)}}></View>
            <CustomButton
              type={'small-primary'}
              text="Save"
              onPress={() => setProgressions(newProgressions)}
            />
          </View>
        </View>
      </ModalMain>
    );
  },
  (props, nextProps) => {
    return (
      props.show === nextProps.show &&
      props.close === nextProps.close &&
      props.setProgressions === nextProps.setProgressions &&
      props.progressionsItem === nextProps.progressionsItem
    );
  },
);
export default ProgressionsMasocycle;

const styles = StyleSheet.create({
  main: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    textAlign: 'center',
    paddingVertical: scale(space_4),
    borderBottomColor: Colors.GRAY_800,
    borderBottomWidth: 1,
  },
  viewPrimary: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: scale(space_16),
    paddingVertical: verticalScale(5),
    backgroundColor: Colors.BLUE_200,
  },
  viewSecondary: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginLeft: scale(space_4),
    paddingHorizontal: scale(space_16),
    paddingVertical: verticalScale(5),
    backgroundColor: Colors.GRAY_900,
  },
  txtItem: {
    ...Gstyles.txt_13_Gray_100,
    marginLeft: scale(space_8),
  },
  content: {
    paddingHorizontal: scale(space_8),
    paddingVertical: verticalScale(space_8),
    marginTop: verticalScale(space_8),
  },
  txtHeader: {
    marginBottom: verticalScale(space_16),
    paddingLeft: scale(space_4),
  },
  viewBtn: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    width: '90%',
    marginBottom: verticalScale(space_12),
  },
  txtDesc: {
    textAlign: 'justify',
    marginTop: verticalScale(space_16),
  },
  txtDesc1: {
    textAlign: 'justify',
    marginTop: verticalScale(space_12),
    marginBottom: verticalScale(space_16),
  },
});
