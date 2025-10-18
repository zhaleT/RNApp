import { StyleSheet, View, Text } from 'react-native';
import React, { memo } from 'react';
import {
  CustomButton,
  CreateMesocycle,
  HeaderComponent,
  MesocycleList,
  GroupMasocycle,
  OptionsMesocycle,
  UpdateDayMasocycle,
  ProgressionsMasocycle,
  DeleteMesocycle,
  ImageBackground,
} from '~/components';
import { goBack } from '~/navigation/Methods';
import { space_16, space_8 } from '~/constants';
import { Gstyles } from '~/style/Gstyles';
import { verticalScale } from '~/utils/styles';
import { useCreateMesocycle } from '~/hooks/useMesocycle';
import {
  DraggedItemProps,
  MesocycleListProps,
  ProgressionProps,
  ViewCardCreateMesocycleProps,
} from '~/types/mesocycle';

const ViewCard = memo(
  ({
    dayItems,
    setShowDeleteMesocycle,
    changeDay,
    setShowMoreMuscle,
    changeSortItem,
    loading,
    clicExercise,
    progressions,
    plan,
  }: ViewCardCreateMesocycleProps) => (
    <MesocycleList
      data={dayItems}
      deletedItem={(
        item: MesocycleListProps | DraggedItemProps,
        isDay: boolean,
      ) =>
        setShowDeleteMesocycle({
          show: true,
          item: item,
          isDay: isDay,
        })
      }
      changeDay={(item: MesocycleListProps, val: string) => {
        changeDay(item, val);
      }}
      addMasocycleGroup={(id: number) => {
        setShowMoreMuscle({ id: id, show: true });
      }}
      loading={loading}
      changeSortItem={changeSortItem}
      clicExercise={(val: string, id: number, exerciseId: string | null) =>
        clicExercise(val, id, true, exerciseId ? true : false, exerciseId)
      }
      progressions={progressions}
      preview={plan === 3}
      addDay={() => {
        setShowMoreMuscle({ show: true, id: 0 });
      }}
    />
  ),
  (prevProps, nextProps) => {
    return (
      prevProps.changeDay === nextProps.changeDay &&
      prevProps.dayItems === nextProps.dayItems &&
      prevProps.loading === nextProps.loading &&
      prevProps.clicExercise === nextProps.clicExercise &&
      prevProps.progressions === nextProps.progressions &&
      prevProps.plan === nextProps.plan &&
      prevProps.changeSortItem === nextProps.changeSortItem &&
      prevProps.setShowDeleteMesocycle === nextProps.setShowDeleteMesocycle &&
      prevProps.setShowMoreMuscle === nextProps.setShowMoreMuscle
    );
  },
);
const CreateMesocycleDaysScreen: React.FC<{ route: any }> = memo(
  ({ route }) => {
    const {
      userMesocycleActive,
      plan,
      perWeekStyle,
      clickBackMeso,
      dayItems,
      setShowOptions,
      clickSaveMeso,
      showOptions,
      setLoading,
      autofillExercises,
      clearExercises,
      setShowTemplateMesocycles,
      setUpateStartDay,
      setShowProgressions,
      saveMesocycles,
      setSaveMesocycles,
      save,
      showMoreMuscle,
      clicExercise,
      setShowMoreMuscle,
      udpateStartDay,
      updateDays,
      showProgressions,
      setProgressions,
      progressions,
      showDeleteMesocycle,
      setShowDeleteMesocycle,
      deletedItem,
      changeSortItem,
      loading,
      changeDay,
      isSaveMesocycles,
    } = useCreateMesocycle(
      route?.params?.plan !== undefined ? route?.params : route?.params?.params,
    );

    return (
      <ImageBackground>
        <HeaderComponent
          isBack={true}
          child={
            <View
              style={[Gstyles.CenterContent, { top: verticalScale(space_8) }]}
            >
              <Text style={Gstyles.txt_18_Gray_100}>
                {plan === 3 && route?.params.nameMesocycle
                  ? route?.params.nameMesocycle
                  : userMesocycleActive?.nameTemplate
                  ? `${userMesocycleActive?.nameTemplate} Mesocycle`
                  : 'Untitled Mesocycle'}
              </Text>
              <View style={Gstyles.flexDirectionRow}>
                <Text style={Gstyles.txt_11_Gray_400}>Generated from</Text>
                <Text style={Gstyles.txt_11_Bold_Gray_400}>
                  {' '}
                  {perWeekStyle}
                </Text>
              </View>
            </View>
          }
          sideBar={userMesocycleActive}
          onPressBack={clickBackMeso}
        />
        {dayItems && (
          <ViewCard
            dayItems={dayItems}
            setShowDeleteMesocycle={setShowDeleteMesocycle}
            changeDay={changeDay}
            setShowMoreMuscle={setShowMoreMuscle}
            changeSortItem={changeSortItem}
            loading={loading}
            clicExercise={clicExercise}
            progressions={progressions}
            plan={plan}
          />
        )}
        {plan !== 3 ? (
          <View style={styles.viewBtn}>
            <CustomButton
              type={'medium-tertiary'}
              text={'Options'}
              onPress={() => {
                setShowOptions(true);
              }}
            />
            <CustomButton
              type={'medium-primary'}
              text={'Create'}
              onPress={() => clickSaveMeso()}
            />
          </View>
        ) : (
          <View style={styles.viewBtnOK}>
            <CustomButton
              type={'medium-primary'}
              text={'Ok'}
              onPress={() => goBack()}
            />
          </View>
        )}
        {showOptions && (
          <OptionsMesocycle
            show={showOptions}
            autofillExercises={() => {
              setLoading(true);
              setTimeout(() => {
                autofillExercises();
                setShowOptions(false);
                setLoading(false);
              }, 200);
            }}
            clearExercises={() => {
              setLoading(true);
              setTimeout(() => {
                clearExercises();
                setShowOptions(false);
                setLoading(false);
              }, 200);
            }}
            saveTemplate={() => {
              setShowTemplateMesocycles(true);
              setShowOptions(false);
            }}
            updateStartDay={() => {
              setTimeout(() => {
                setUpateStartDay(true);
              }, 100);
              setShowOptions(false);
            }}
            editProgressions={() => {
              setTimeout(() => {
                setShowProgressions(true);
              }, 100);
              setShowOptions(false);
            }}
            close={() => {
              setShowOptions(false);
            }}
          />
        )}
        {/* {showTemplateMesocycles && (
        <SaveTemplateMesocycle
          show={showTemplateMesocycles}
          close={() => setShowTemplateMesocycles(false)}
          save={saveDraftMesocycle}
        />
      )} */}
        {saveMesocycles && (
          <CreateMesocycle
            show={saveMesocycles}
            close={() => {
              setSaveMesocycles(false);
            }}
            save={save}
            plan={plan}
            isSaveMesocycles={isSaveMesocycles}
          />
        )}
        {showMoreMuscle.show && (
          <GroupMasocycle
            addMasocycleGroup={(val: string) => {
              clicExercise(val, showMoreMuscle.id, false, false, null);
            }}
            showMoreMuscle={showMoreMuscle.show}
            close={() => setShowMoreMuscle({ show: false, id: 0 })}
          />
        )}
        {udpateStartDay && (
          <UpdateDayMasocycle
            show={udpateStartDay}
            close={() => setUpateStartDay(false)}
            updateDays={(startDay: string, otherDays: string[]) =>
              updateDays(startDay, otherDays)
            }
            dayItems={dayItems}
          />
        )}
        {showProgressions && (
          <ProgressionsMasocycle
            setProgressions={(val: ProgressionProps[]) => {
              setProgressions(val);
              setShowProgressions(false);
            }}
            show={showProgressions}
            close={() => setShowProgressions(false)}
            progressionsItem={progressions}
          />
        )}
        {showDeleteMesocycle.show && (
          <DeleteMesocycle
            show={showDeleteMesocycle.show}
            close={() =>
              setShowDeleteMesocycle({
                ...showDeleteMesocycle,
                show: false,
                isDay: true,
              })
            }
            isDay={showDeleteMesocycle.isDay}
            deleteItem={() => deletedItem()}
          />
        )}
      </ImageBackground>
    );
  },
  (prevProps, nextProps) => {
    return prevProps === nextProps;
  },
);

export default CreateMesocycleDaysScreen;

const styles = StyleSheet.create({
  main: {
    flexDirection: 'row',
  },
  viewBtn: {
    position: 'absolute',
    bottom: verticalScale(space_16),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    width: '100%',
  },
  viewBtnOK: {
    position: 'absolute',
    bottom: verticalScale(space_16),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    width: '90%',
  },
});
