import React, {memo} from 'react';
import {Text, StyleSheet, View, TouchableOpacity} from 'react-native';
import {
  heightSize,
  historyEmp,
  space_16,
  space_32,
  space_40,
  space_56,
} from '~/constants';
import {scale, verticalScale} from '~/utils/styles';
import FastImage from 'react-native-fast-image';
import {navigate} from '~/navigation/Methods';
import {PlusSvg} from '~/assets/icons';
import {
  EditUserMesocycle,
  RemoveMesocycle,
  EditNameMesocycle,
  AddNotesMesocycle,
  HeaderComponent,
  ListMesocycleCard,
  BlurViewHeader,
  ImageBackground,
  SkeletonMesocycle,
  ShareMesocycle,
} from '~/components';
import {Gstyles} from '~/style/Gstyles';
import {useMesocycle} from '~/hooks/useMesocycle';
import {userMesocycleModel} from '~/store/userMesocycle/userMesocycleSlice';

const MesocycleScreen: React.FC<{}> = memo(({}) => {
  const {
    deleteUserMesocycle,
    editeName,
    playMesocycle,
    onPressPreview,
    setItemMesocycle,
    showEditMesocycle,
    showEditNameMesocycle,
    showAddNotsMesocycle,
    showRemoveMesocycle,
    loading,
    isBlur,
    data,
    setShowEditMesocycle,
    setIsBlur,
    showItemMesocycle,
    setShowEditNameMesocycle,
    setShowRemoveMesocycle,
    setShowAddNotesMesocycle,
    setShowShareMesocycle,
    showShareMesocycle,
  } = useMesocycle();
  return (
    <ImageBackground>
      <View style={styles.main}>
        <HeaderComponent
          isBack={data?.find(p => p.start && !p.isDelete) ? true : false}
          namePage={'Mesocycle'}
          sideBar={data?.find(p => p.start && !p.isDelete) ? true : false}
        />
        {loading ? (
          <View style={styles.centerActivityIndicator}>
            <SkeletonMesocycle />
          </View>
        ) : (
          <>
            {!data || data?.length === 0 ? (
              <View
                style={[
                  styles.center,
                  {
                    marginTop: verticalScale(space_40 + heightSize),
                  },
                ]}>
                <FastImage
                  style={styles.imageStyle}
                  resizeMode={FastImage.resizeMode.contain}
                  source={historyEmp}
                />
                <Text style={[Gstyles.header_20_Green_100, styles.titleEmp]}>
                  No mesocycle created
                </Text>
                <Text
                  style={[Gstyles.txt_16_Gray_300, styles.subTitleEmp]}
                  numberOfLines={3}>
                  {`All of your mesocycles will show up here... \n When you finally do one.`}
                </Text>
              </View>
            ) : (
              <ListMesocycleCard
                data={data}
                clickItem={(item: userMesocycleModel) => {
                  setItemMesocycle(item);
                  setShowEditMesocycle(true);
                }}
                setBlur={(val: boolean) => setIsBlur(val)}
                playMesocycle={(item: userMesocycleModel) =>
                  playMesocycle(item)
                }
              />
            )}
            <View style={[styles.viewPlus]}>
              <TouchableOpacity
                style={[styles.containerPlus]}
                onPress={() => {
                  navigate('PlanMesocycleRoot', {
                    screen: 'PlanMesocycleScreen',
                  });
                }}>
                <PlusSvg />
              </TouchableOpacity>
            </View>

            {showEditMesocycle && showItemMesocycle && (
              <EditUserMesocycle
                show={showEditMesocycle}
                item={showItemMesocycle}
                onPressEdit={() => {
                  setTimeout(() => {
                    setShowEditNameMesocycle(true);
                  }, 200);
                  setShowEditMesocycle(false);
                }}
                onPressRemove={() => {
                  setTimeout(() => {
                    setShowRemoveMesocycle(true);
                  }, 200);
                  setShowEditMesocycle(false);
                }}
                onPressAddNotes={() => {
                  setTimeout(() => {
                    setShowAddNotesMesocycle(true);
                  }, 200);
                  setShowEditMesocycle(false);
                }}
                onPressPreview={onPressPreview}
                close={() => setShowEditMesocycle(false)}
                onPressShareMeso={() => {
                  setTimeout(() => {
                    setShowShareMesocycle(true);
                  }, 200);
                  setShowEditMesocycle(false);
                }}
              />
            )}
            {showRemoveMesocycle && showItemMesocycle && (
              <RemoveMesocycle
                show={showRemoveMesocycle}
                item={showItemMesocycle}
                close={() => setShowRemoveMesocycle(false)}
                deleteItem={() => deleteUserMesocycle(showItemMesocycle)}
              />
            )}
            {showEditNameMesocycle && showItemMesocycle && (
              <EditNameMesocycle
                show={showEditNameMesocycle}
                item={showItemMesocycle}
                close={() => setShowEditNameMesocycle(false)}
                editeName={(name: string) => {
                  editeName(showItemMesocycle, name);
                }}
              />
            )}
            {showAddNotsMesocycle && showItemMesocycle && (
              <AddNotesMesocycle
                show={showAddNotsMesocycle}
                item={showItemMesocycle}
                close={() => setShowAddNotesMesocycle(false)}
              />
            )}
            {showShareMesocycle && showItemMesocycle && (
              <ShareMesocycle
                show={showShareMesocycle}
                item={showItemMesocycle}
                close={() => setShowShareMesocycle(false)}
              />
            )}
          </>
        )}

        {!showEditMesocycle &&
          !showRemoveMesocycle &&
          !showEditNameMesocycle &&
          !showAddNotsMesocycle &&
          isBlur && <BlurViewHeader />}
      </View>
    </ImageBackground>
  );
});
export default MesocycleScreen;

const styles = StyleSheet.create({
  main: {
    flex: 1,
    width: '100%',
  },
  imageStyle: {
    height: scale(301),
    width: scale(301),
    alignItems: 'center',
    borderRadius: 40,
  },
  titleEmp: {
    paddingTop: verticalScale(space_56),
    textAlign: 'center',
  },
  subTitleEmp: {
    paddingHorizontal: scale(space_40),
    textAlign: 'center',
    paddingTop: verticalScale(space_16),
  },
  center: {
    alignItems: 'center',
    flex: 1,
    zIndex: 1,
  },
  containerPlus: {
    elevation: 1,
    zIndex: 10,
  },
  viewPlus: {
    width: '100%',
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    position: 'absolute',
    bottom: verticalScale(space_32),
    right: scale(space_32),
    zIndex: 99,
  },
  centerActivityIndicator: {
    flex: 1,
  },
});
