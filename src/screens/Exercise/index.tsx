import {
  StyleSheet,
  View,
  Text,
  Platform,
  TouchableOpacity,
} from 'react-native';
import React, { memo } from 'react';
import {
  CustomButton,
  ListAllExercise,
  SkeletonExercises,
  HeaderComponent,
  BlurViewHeader,
  SearchBarText,
  ContainerCardMain,
  FilterExercises,
  ImageBackground,
} from '~/components';
import { verticalScale, scale } from '~/utils/styles';
import { Gstyles } from '~/style/Gstyles';
import {
  space_12,
  space_8,
  space_80,
  space_24,
  space_44,
  space_48,
  space_20,
  space_16,
  space_4,
} from '~/constants';
import { CheckBoxNoSvg, CheckBoxSvg, SortSvg } from '~/assets/icons';
import { Colors } from '~/style';
import { navigate, goBack } from '~/navigation/Methods';
import { useExercise } from '~/hooks/useExercise';
import { Exercise, ExercisesProps } from '~/types/exercise';
import { userCustomExerciseModel } from '~/store/userCustomExercise/userCustomExerciseSlice';

const ViewAllExercise = memo(
  ({
    data,
    setIsBlur,
    selectItems,
    items,
    filter,
    addExercises,
    check,
  }: ExercisesProps) => {
    return (
      <ListAllExercise
        data={data}
        setBlur={setIsBlur}
        selectItems={selectItems}
        items={items}
        showDateit={(item: (userCustomExerciseModel | Exercise)[]) => {
          navigate('ExerciseDetailsRoot', {
            screen: 'ExerciseDetailsScreen',
            params: {
              exerciseItem: item,
              addExercises: (
                dataEx: (userCustomExerciseModel | Exercise)[],
              ) => {
                addExercises(dataEx, false);
              },
            },
          });
        }}
        customExercise={() =>
          navigate('CreateExerciseRoot', {
            screen: 'CreateExerciseScreen',
            params: {
              exerciseGroup: filter.group,
              exerciseTypee: filter.type,
            },
          })
        }
      />
    );
  },
);
const BottomButtons = memo(
  ({
    items,
    showRepeat,
    check,
    setCheck,
    addExercises,
    selectOneItem,
  }: {
    items: (userCustomExerciseModel | Exercise)[];
    showRepeat: boolean;
    check: boolean;
    setCheck: (value: boolean) => void;
    addExercises: (
      dataSelected: (userCustomExerciseModel | Exercise)[],
      check: boolean,
    ) => void;
    selectOneItem: boolean;
  }) => {
    if (items.length === 0) return null;

    return (
      <View
        style={[
          showRepeat ? styles.startContinueBtn : styles.startContinueBtn1,
        ]}
      >
        {showRepeat && (
          <TouchableOpacity
            style={styles.viewCheck}
            onPress={() => setCheck(!check)}
          >
            {check ? (
              <CheckBoxSvg size={'20'} />
            ) : (
              <CheckBoxNoSvg size={'20'} />
            )}
            <Text style={[Gstyles.txt_13_Gray_100, styles.modalText]}>
              Repeat until the end of this mesocycle
            </Text>
          </TouchableOpacity>
        )}
        <CustomButton
          type="small-primary"
          text={`${selectOneItem ? 'Replace' : 'Add'} ${
            items.length > 1 ? items.length : ''
          } ${items.length > 1 ? 'exercises' : 'exercise'}`}
          onPress={() => {
            addExercises(items, check);
            goBack();
          }}
        />
      </View>
    );
  },
  (prevProps, nextProps) =>
    prevProps.items === nextProps.items &&
    prevProps.showRepeat === nextProps.showRepeat &&
    prevProps.check === nextProps.check &&
    prevProps.selectOneItem === nextProps.selectOneItem,
);
const SearchAndFilter = memo(
  ({
    keyboardHeight,
    searchTxt,
    setSearchTxt,
    showFilter,
    setShowFilter,
    filter,
  }: {
    keyboardHeight: number;
    searchTxt: string;
    setSearchTxt: (text: string) => void;
    showFilter: boolean;
    setShowFilter: (value: boolean) => void;
    filter: { author: string; group: string; type: string };
  }) => {
    return (
      <View
        style={[
          styles.action,
          Platform.OS === 'ios'
            ? keyboardHeight > 0 && {
                bottom: verticalScale(keyboardHeight - space_44),
              }
            : keyboardHeight > 0 && { bottom: 0 },
        ]}
      >
        <SearchBarText
          setFilteredData={setSearchTxt}
          placeholder={''}
          txt={searchTxt}
          fillrow={true}
        />
        <ContainerCardMain onPress={() => setShowFilter(!showFilter)}>
          <View style={styles.viewSVG}>
            <SortSvg size={'20'} />
          </View>
        </ContainerCardMain>
        {(filter.author !== '' ||
          filter.group !== '' ||
          filter.type !== '') && <View style={styles.dot}></View>}
      </View>
    );
  },
  (prevProps, nextProps) =>
    prevProps.keyboardHeight === nextProps.keyboardHeight &&
    prevProps.searchTxt === nextProps.searchTxt &&
    prevProps.showFilter === nextProps.showFilter &&
    prevProps.filter === nextProps.filter,
);

const ExerciseScreen: React.FC<{ route }> = memo(
  ({ route }) => {
    const {
      setIsBlur,
      selectItems,
      addExercises,
      check,
      filter,
      data,
      items,
      selectOneItem,
      closeModal,
      loaded,
      keyboardHeight,
      setFilter,
      showRepeat,
      setCheck,
      setShowFilter,
      showFilter,
      isBlur,
      setSearchTxt,
      searchTxt,
    } = useExercise(
      route.params.addExercises ? route.params : route.params.params,
    );
    return (
      <ImageBackground>
        <HeaderComponent
          isBack={true}
          namePage={'exercises'}
          sideBar={true}
          onPressBack={() => {
            !selectOneItem && closeModal();
            goBack();
          }}
        />
        {loaded ? (
          <>
            {data.length > 0 ? (
              <ViewAllExercise
                data={data}
                setIsBlur={setIsBlur}
                selectItems={selectItems}
                items={items}
                filter={filter}
                addExercises={addExercises}
                check={check}
              />
            ) : (
              <View
                style={[
                  Gstyles.CenterContent,
                  { height: '100%' },
                  Platform.OS === 'ios' &&
                    keyboardHeight > 0 && {
                      bottom: verticalScale(space_80),
                    },
                ]}
              >
                <Text
                  style={[
                    Gstyles.txt_16_Gray_300,
                    { marginBottom: verticalScale(space_24) },
                  ]}
                >
                  No exercises match your results
                </Text>
                <CustomButton
                  type="small-primary"
                  text={`Clear filters`}
                  onPress={() => setFilter({ group: '', author: '', type: '' })}
                />
              </View>
            )}
          </>
        ) : (
          <SkeletonExercises />
        )}
        {items.length > 0 && (
          <BottomButtons
            items={items}
            showRepeat={showRepeat}
            check={check}
            setCheck={setCheck}
            addExercises={addExercises}
            selectOneItem={selectOneItem}
          />
        )}
        <SearchAndFilter
          keyboardHeight={keyboardHeight}
          searchTxt={searchTxt}
          setSearchTxt={setSearchTxt}
          showFilter={showFilter}
          setShowFilter={setShowFilter}
          filter={filter}
        />
        {showFilter && (
          <FilterExercises
            show={showFilter}
            close={() => setShowFilter(false)}
            apply={(group, author, type) => {
              setShowFilter(false);
              setFilter({ group, author, type });
            }}
            group={filter.group}
            author={filter.author}
            type={filter.type}
            clearItems={() => setFilter({ group: '', author: '', type: '' })}
          />
        )}
        {!showFilter && isBlur && <BlurViewHeader />}
      </ImageBackground>
    );
  },
  (prevProps, nextProps) =>
    prevProps.route.params.closeModal === nextProps.route.params.closeModal &&
    prevProps.route.params.selectOneItem ===
      nextProps.route.params.selectOneItem &&
    prevProps.route.params.group === nextProps.route.params.group &&
    prevProps.route.params.exerciseId === nextProps.route.params.exerciseId &&
    prevProps.route.params.showRepeat === nextProps.route.params.showRepeat,
);
export default ExerciseScreen;
const styles = StyleSheet.create({
  startContinueBtn1: {
    position: 'absolute',
    bottom: verticalScale(space_80),
    right: scale(space_20),
  },
  startContinueBtn: {
    position: 'absolute',
    bottom: verticalScale(space_80),
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  action: {
    width: '100%',
    flexDirection: 'row',
    height: verticalScale(Platform.OS === 'ios' ? 60 : 70),
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    bottom: verticalScale(space_12),
    paddingHorizontal: scale(space_16),
  },
  viewSVG: {
    paddingHorizontal: scale(space_12),
    paddingVertical: verticalScale(space_12),
  },
  dot: {
    width: scale(10),
    height: scale(10),
    backgroundColor: Colors.GREEN_400,
    borderRadius: 100,
    bottom: verticalScale(space_44),
    right: scale(space_48),
    zIndex: 2,
    position: 'absolute',
  },
  viewCheck: {
    flexDirection: 'row',
    backgroundColor: Colors.GRAY_400,
    alignItems: 'center',
    justifyContent: 'flex-start',
    width: '50%',
    borderRadius: 5,
    paddingLeft: scale(space_4),
  },
  modalText: {
    paddingVertical: scale(space_8),
    color: Colors.WHITE,
    textAlign: 'left',
    paddingLeft: scale(space_8),
  },
});
