import React, {memo, useCallback} from 'react';
import {StyleSheet, Text, View, Platform, TouchableOpacity} from 'react-native';
import {scale, verticalScale} from '~/utils/styles';
import {Colors} from '~/style';
import {Gstyles} from '~/style/Gstyles';
import Image from 'react-native-fast-image';
import {
  space_12,
  space_32,
  space_4,
  space_56,
  space_8,
  space_80,
} from '~/constants';
import {SetsIcon, CheckCircleSvg} from '~/assets/icons';
import {ItemImageProps, ItemProgressPicProps} from '~/types/progressPic';
import {weeklyChekinModel} from '~/store/weeklyChekin/weeklyChekinSlice';
var RNFS = require('react-native-fs');

const ImageItem = memo(
  ({
    item,
    type,
    selectItemImage,
    selectImage,
  }: {
    item: weeklyChekinModel;
    type: string;
    selectItemImage: (item: weeklyChekinModel, type: string) => void;
    selectImage: ItemImageProps[];
  }) => {
    const getUrl = useCallback((name: string) => {
      const url =
        (Platform.OS === 'ios' ? '' : 'file:') +
        `${RNFS.DocumentDirectoryPath}/sculp/${name}`;
      return {
        uri: url,
      };
    }, []);
    const allowSelect =
      selectImage.length === 0 ||
      selectImage.findIndex((p: {whichPic: string}) => p.whichPic === type) !==
        -1;
    return (
      <TouchableOpacity
        onPress={() => allowSelect && selectItemImage(item, type)}>
        <Image
          style={[styles.image]}
          resizeMode="cover"
          source={getUrl(
            type === 'back'
              ? item.back_pic || ''
              : type === 'front'
              ? item.front_pic || ''
              : item.side_pic || '',
          )}
        />
        {!allowSelect && <View style={styles.overlay} />}
        {selectImage.findIndex(
          (p: {id: number | null; whichPic: string}) =>
            p.id === item.id && p.whichPic === type,
        ) !== -1 && (
          <>
            <View style={styles.overlaySelected} />
            <View style={styles.overlaySelectedChecked}>
              <CheckCircleSvg size="21" />
            </View>
          </>
        )}
      </TouchableOpacity>
    );
  },
);
const ItemImage = memo(
  ({
    item,
    selectImage,
    selectItemImage,
  }: {
    item: weeklyChekinModel;
    selectImage: ItemImageProps[];
    selectItemImage: (item: weeklyChekinModel, type: string) => void;
  }) => {
    return (
      <View style={styles.viewImage}>
        {['back', 'front', 'side'].map(type => (
          <ImageItem
            item={item}
            type={type}
            selectImage={selectImage}
            selectItemImage={selectItemImage}
          />
        ))}
      </View>
    );
  },
);

const ItemProgressPic: React.FC<ItemProgressPicProps> = memo(
  ({
    item,
    setShowList,
    showList,
    userSetting,
    selectImage,
    selectItemImage,
    index,
  }: ItemProgressPicProps) => {
    return (
      <View style={[styles.main, {}]}>
        {item.isSubHeader ? (
          <View style={[styles.subHeader]}>
            <Text style={[Gstyles.txt_13_Gray_200, styles.viewItem]}>
              {item.headerDate}
            </Text>
            <View style={styles.flexRow}>
              <Text style={Gstyles.txt_13_Green_100}>
                {item.nameUserMesocycle}
              </Text>
              <View style={styles.viewDot} />
              <Text style={Gstyles.txt_11_Gray_300}>{item.goal}</Text>
            </View>
            <TouchableOpacity style={{width: '10%'}} onPress={setShowList}>
              {index === 0 ? <SetsIcon /> : <View />}
            </TouchableOpacity>
          </View>
        ) : item.weekHeader ? (
          <View style={[styles.headerContent1]}>
            <Text style={Gstyles.txt_14_Gray_200}>week:{item.week}</Text>
            <View style={Gstyles.flexDirectionRow}>
              <Text style={Gstyles.txt_13_Gray_400}>Average weight: </Text>
              <Text style={Gstyles.txt_13_Gray_100}>
                {` ${item.avgWeight} ${userSetting.mu === '1' ? 'kg' : 'lbs'}`}
              </Text>
            </View>
          </View>
        ) : (
          <View
            style={[
              styles.headerContent,
              showList
                ? {height: verticalScale(space_32)}
                : {height: verticalScale(100)},
            ]}>
            <View style={[showList ? styles.infoWeek1 : styles.infoWeek]}>
              <View style={styles.flexRow}>
                <Text style={Gstyles.txt_13_Gray_200}>{item.date}</Text>
                {userSetting?.sex === '1' && (
                  <View
                    style={[
                      styles.svgMens,
                      {
                        backgroundColor:
                          item.element.mens === 3
                            ? Colors.RED_600
                            : Colors.YELLOW_400,
                        display: [2, 3].includes(item.element.mens)
                          ? 'flex'
                          : 'none',
                      },
                    ]}
                  />
                )}
              </View>

              <Text style={Gstyles.txt_13_Gray_100}>
                {` ${item.weight} ${userSetting.mu === '1 ' ? 'kg' : 'lbs'}`}
              </Text>
            </View>
            {!showList && item.element && (
              <ItemImage
                item={item.element}
                selectImage={selectImage}
                selectItemImage={selectItemImage}
              />
            )}
          </View>
        )}
      </View>
    );
  },
  (prevProps, nextProps) => {
    return prevProps.item === nextProps.item &&
      prevProps.showList === nextProps.showList &&
      prevProps.userSetting === nextProps.userSetting &&
      prevProps.selectImage === nextProps.selectImage
      ? true
      : false;
  },
);
export default ItemProgressPic;
const styles = StyleSheet.create({
  main: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  subHeader: {
    flexDirection: 'row',
    width: '100%',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    height: verticalScale(space_32),
    zIndex: 99,
    flex: 1,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '95%',
    marginBottom: verticalScale(space_12),
  },
  headerContent1: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '95%',
    marginBottom: verticalScale(space_12),
    height: verticalScale(space_32),
    marginTop: verticalScale(space_4),
  },
  image: {
    width: scale(space_56),
    height: verticalScale(space_80),
    borderRadius: 10,
  },
  viewImage: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '52%',
  },
  infoWeek: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoWeek1: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  viewDot: {
    width: scale(space_4),
    height: scale(space_4),
    borderRadius: 100,
    backgroundColor: Colors.GRAY_200,
    marginHorizontal: scale(space_4),
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: Colors.WHITE,
    opacity: 0.4,
    borderRadius: 10,
  },
  overlaySelected: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: Colors.GREEN_100,
    opacity: 0.6,
    borderRadius: 10,
  },
  overlaySelectedChecked: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  svgMens: {
    backgroundColor: Colors.YELLOW_400,
    borderRadius: 100,
    marginLeft: scale(2),
    height: verticalScale(2),
    paddingHorizontal: scale(space_4),
    paddingVertical: verticalScale(space_4),
  },
  flexRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewItem: {
    textDecorationLine: 'underline',
    marginLeft: verticalScale(space_8),
  },
});
