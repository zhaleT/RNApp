import React, {memo, useCallback, useEffect, useState} from 'react';
import {StyleSheet, Text, View, Platform} from 'react-native';
import {Colors} from '~/style';
import {fontFamily, scale, verticalScale} from '~/utils/styles';
import FastImage from 'react-native-fast-image';
import {
  HeaderComponent,
  ScrollViewBlur,
  BlurViewHeader,
  CustomInfo,
  CustomButton,
  ImageBackground,
} from '~/components';
import {space_20, space_28, space_4, space_56, space_60} from '~/constants';
import {getDatadb} from '~/services/sqllite/db';
import {table} from '~/services/supabase/tableName';
import {Equipment} from '~/types/exercise';
var RNFS = require('react-native-fs');

const ExerciseDetailsScreen: React.FC<{(route, navigation)}> = memo(
  ({route, navigation}) => {
    const {exerciseItem, addExercises} =
      route.params.exerciseItem !== undefined
        ? route.params
        : route.params.params;

    const [isBlur, setIsBlur] = useState(false);

    const [equipment, setEquipment] = useState<Equipment>();

    const handelData = useCallback(async () => {
      const data = await getDatadb(
        `${table.equipments}`,
        `WHERE "id" = "${exerciseItem?.equipmentId}"`,
      );
      if (data && Array.isArray(data)) {
        setEquipment(data[0]);
      }
    }, [exerciseItem?.equipmentId]);

    useEffect(() => {
      if (!equipment) return;
      handelData();
    }, [equipment, handelData]);

    const getImage = useCallback((equipmentId: string) => {
      return {
        uri:
          (Platform.OS === 'ios' ? '' : 'file:') +
          `${RNFS.DocumentDirectoryPath}/sculp/${equipmentId}.webp`,
      };
    }, []);
    return (
      <ImageBackground>
        <HeaderComponent
          isBack={true}
          namePage={
            exerciseItem.name &&
            (exerciseItem.name.length < 50
              ? exerciseItem.name
              : exerciseItem.name.substring(0, 50) + '...')
          }
          sideBar={true}
        />
        <ScrollViewBlur setBlur={setIsBlur} paddinBottom={verticalScale(200)}>
          <View style={styles.topContainer}>
            <View style={styles.equipmentCont}>
              <FastImage
                style={styles.ImageStle}
                resizeMode={FastImage.resizeMode.contain}
                source={getImage(exerciseItem.equipmentId)}
              />
              <Text style={styles.equipName}>{equipment?.name || ''}</Text>
            </View>
            <View style={{width: '66%'}}>
              {exerciseItem.targetMuscleGroup && (
                <CustomInfo
                  title={'Primary Muscle Group'}
                  desc={exerciseItem.targetMuscleGroup}
                />
              )}
              {exerciseItem.secondaryTargetMuscleGroup && (
                <CustomInfo
                  title={'2nd Target Muscle Group'}
                  desc={exerciseItem.secondaryTargetMuscleGroup}
                />
              )}
            </View>
          </View>
          <View style={{paddingHorizontal: scale(space_20)}}>
            {exerciseItem.description && (
              <CustomInfo
                title={'Instruction'}
                desc={exerciseItem.description}
              />
            )}
            {exerciseItem.tips && (
              <CustomInfo title={'Tips'} desc={exerciseItem.tips} />
            )}
          </View>
        </ScrollViewBlur>
        <View style={styles.viewBtnOK}>
          <CustomButton
            type={'medium-primary'}
            text={'Add exercise'}
            onPress={() => {
              addExercises([exerciseItem]);
              navigation.pop(2);
            }}
          />
        </View>
        {isBlur && <BlurViewHeader />}
      </ImageBackground>
    );
  },
);
export default ExerciseDetailsScreen;
const styles = StyleSheet.create({
  containerMain: {
    flex: 1,
  },
  ImageStle: {
    width: scale(space_56),
    height: scale(space_60),
  },
  topContainer: {
    flexDirection: 'row',
    paddingHorizontal: scale(space_20),
    paddingVertical: verticalScale(space_28),
  },
  equipName: {
    alignItems: 'center',
    marginTop: verticalScale(space_4),
    fontSize: 12,
    fontFamily: fontFamily.regular,
    color: Colors.GRAY_100,
  },
  equipmentCont: {
    width: '33%',
    justifyContent: 'center',
    paddingRight: scale(35),
    alignItems: 'center',
  },
  viewBtnOK: {
    position: 'absolute',
    bottom: verticalScale(space_20),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    width: '95%',
  },
});
