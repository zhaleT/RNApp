import {StyleSheet, Text, View, TouchableOpacity, Platform} from 'react-native';
import React, {memo, useCallback} from 'react';
import {Colors} from '~/style';
import {QuestionHelpSvg, TrashSvg} from '~/assets/icons';
import {Gstyles} from '~/style/Gstyles';
import {space_28, space_4, space_40, space_48, space_8} from '~/constants';
import {scale, verticalScale} from '~/utils/styles';
import FastImage from 'react-native-fast-image';
import {PaginateTwoSvg} from '~/assets/icons';
import {
  DraggedItemProps,
  MesocycleCardItemProps,
  ProgressionProps,
} from '~/types/mesocycle';

var RNFS = require('react-native-fs');

const ViewSelectList = memo(
  ({
    item,
    progressions,
    preview,
    clicExercise,
  }: {
    item: DraggedItemProps;
    progressions: ProgressionProps[];
    preview: boolean;
    clicExercise: () => void;
  }) => {
    const isPrimary =
      item?.groupEx && progressions
        ? progressions.find((p: {group: string}) => p.group === item.groupEx)
            ?.primary
        : true;
    const getImage = useCallback((equipmentId: number) => {
      return {
        uri:
          (Platform.OS === 'ios' ? '' : 'file:') +
          `${RNFS.DocumentDirectoryPath}/sculp/${equipmentId}.webp`,
      };
    }, []);
    return (
      <View
        style={{
          flexDirection: 'row',
        }}>
        <View style={{}}>
          {item.equipmentId ? (
            <FastImage
              style={styles.ImageStle}
              resizeMode={FastImage.resizeMode.contain}
              source={getImage(item.equipmentId)}
            />
          ) : (
            <View style={{top: verticalScale(space_4), left: scale(space_4)}}>
              <QuestionHelpSvg
                color={Colors.GRAY_500}
                width={scale(space_48).toString()}
                height={verticalScale(space_48).toString()}
              />
            </View>
          )}
        </View>
        <View style={styles.viewItem}>
          <View style={[Gstyles.flexDirectionRow, Gstyles.CenterContent]}>
            <Text
              style={[
                Gstyles.txt_13_Gray_400,
                {marginRight: verticalScale(space_4)},
              ]}>
              {item.index + 1}
            </Text>
            <TouchableOpacity
              disabled={preview}
              onPress={() => !preview && clicExercise()}>
              {!item.exerciseName ? (
                <Text style={Gstyles.txt_13_Gray_400}>Choose an exercise</Text>
              ) : (
                <Text numberOfLines={1} style={[Gstyles.txt_13_bold_Green_100]}>
                  {item.exerciseName &&
                    (item.exerciseName.length < 35
                      ? item.exerciseName
                      : item.exerciseName.substring(0, 35) + '...')}
                </Text>
              )}
            </TouchableOpacity>
          </View>
          <View
            style={[
              Gstyles.flexDirectionRow,
              Gstyles.CenterContent,
              {height: verticalScale(space_28)},
            ]}>
            {item.groupEx && (
              <View style={styles.viewGroup}>
                <Text style={Gstyles.txt_12_Green_100}>{item.groupEx}</Text>
              </View>
            )}
            {!isPrimary && (
              <View style={{marginHorizontal: verticalScale(space_8)}}>
                <PaginateTwoSvg />
              </View>
            )}
          </View>
        </View>
      </View>
    );
  },
);
const MesocycleCardItems: React.FC<MesocycleCardItemProps> = memo(
  ({
    deleteItemData,
    item,
    clicExercise,
    progressions,
    preview,
  }: MesocycleCardItemProps) => {
    return (
      <TouchableOpacity
        onPress={() => {}}
        style={[
          {
            backgroundColor: Colors.GRAY_1100,
            paddingHorizontal: scale(space_4),
          },
          {},
        ]}>
        <View style={[styles.mainConatiner]}>
          <View style={styles.main}>
            <ViewSelectList
              item={item}
              progressions={progressions}
              preview={preview}
              clicExercise={clicExercise}
            />
            <View style={styles.viewTrag}>
              {!preview && (
                <TouchableOpacity onPress={() => deleteItemData()}>
                  <TrashSvg danger={true} />
                </TouchableOpacity>
              )}
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  },
  (props, nextProps) => {
    return (
      props.item === nextProps.item &&
      props.deleteItemData === nextProps.deleteItemData &&
      props.clicExercise === nextProps.clicExercise &&
      props.progressions === nextProps.progressions &&
      props.preview === nextProps.preview
    );
  },
);
export default MesocycleCardItems;
const styles = StyleSheet.create({
  mainConatiner: {
    alignItems: 'center',
    borderBottomColor: Colors.GRAY_600,
    borderBottomWidth: 1,
    height: 70,
    width: '100%',
    flexDirection: 'row',
    paddingTop: verticalScale(space_8),
  },
  main: {
    flexDirection: 'row',
    width: '95%',
    justifyContent: 'space-between',
  },
  viewTrag: {
    justifyContent: 'center',
  },
  ImageStle: {
    marginRight: scale(space_8),
    height: verticalScale(space_40),
    width: scale(space_40),
  },
  viewGroup: {
    borderWidth: 1,
    borderColor: Colors.GRAY_500,
    paddingVertical: verticalScale(2),
    paddingHorizontal: scale(space_4),
    borderRadius: 5,
  },
  viewItem: {
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
});
