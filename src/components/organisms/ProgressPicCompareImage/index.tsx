import moment from 'moment';
import React, {memo, useEffect, useRef, useState} from 'react';
import {
  Dimensions,
  Image,
  StyleSheet,
  Text,
  View,
  Platform,
} from 'react-native';
import {useSelector} from 'react-redux';
import {scale, verticalScale} from '~/utils/styles';
import {Colors} from '~/style';
import ImageZoom from 'react-native-image-pan-zoom';
import {
  space_12,
  space_16,
  space_20,
  space_32,
  space_4,
  space_60,
  space_8,
} from '~/constants';
import {Gstyles} from '~/style/Gstyles';
import {RootState} from '~/store';
import {ProgressPicCompareImageProps} from '~/types/progressPic';
import {userMesocycleModel} from '~/store/userMesocycle/userMesocycleSlice';
import {getDatadb} from '~/services/sqllite/db';
import {table} from '~/services/supabase/tableName';

const h = Dimensions.get('screen').height;
const w = Dimensions.get('window').width;
var RNFS = require('react-native-fs');

const ProgressPicCompareImage: React.FC<ProgressPicCompareImageProps> = memo(
  ({comps, showType, index}: ProgressPicCompareImageProps) => {
    const [mesocycle, setMesocycles] = useState<userMesocycleModel>();

    const userSetting = useSelector((state: RootState) => state?.user?.value);

    const getDataMesocycles = React.useCallback(async () => {
      const data = await getDatadb(
        `${table.userMesocycle}`,
        `WHERE "id" = '${comps[index]?.userMesocycleId}'`,
      );
      if (Array.isArray(data)) {
        setMesocycles(data[0]);
      }
    }, [comps, index]);
    const isFirstRender = useRef(true);
    useEffect(() => {
      if (isFirstRender.current) {
        getDataMesocycles();
      }
    }, [getDataMesocycles]);
    const findWPName = React.useCallback(() => {
      let nameWP = mesocycle?.name || '';
      nameWP = nameWP?.length > 22 ? nameWP?.substring(0, 22) + '...' : nameWP;
      return nameWP;
    }, [mesocycle]);
    const getDate = React.useCallback(
      (indexDate: number) => {
        const formatDate = moment(comps[indexDate]?.created_at).format(
          'YYYY/MM/DD',
        );
        return formatDate;
      },
      [comps],
    );
    const getImage = React.useCallback(
      ({indexImage, type}: {indexImage: number; type?: string}) => {
        const image = type
          ? type === 'front'
            ? comps[indexImage].front_pic
            : type === 'back'
            ? comps[indexImage].back_pic
            : comps[indexImage].side_pic
          : showType === 'front'
          ? comps[indexImage].front_pic
          : showType === 'back'
          ? comps[indexImage].back_pic
          : comps[indexImage].side_pic;

        return (
          (Platform.OS === 'ios' ? '' : 'file:') +
          `${RNFS.DocumentDirectoryPath}/sculp/${image}`
        );
      },
      [comps, showType],
    );

    return (
      <View style={styles.centerS}>
        <View style={styles.imageBox1}>
          <ImageZoom
            cropWidth={w * 0.4}
            cropHeight={verticalScale(300)}
            imageWidth={scale(170)}
            minScale={1}
            imageHeight={verticalScale(300)}
            style={{borderRadius: 10}}>
            <Image
              style={styles.imageS}
              resizeMode="contain"
              source={{
                uri: getImage({indexImage: index}),
              }}
            />
          </ImageZoom>
        </View>
        <Text style={[Gstyles.txt_13_bold_Green_100, styles.unitText]}>
          {comps[index]?.weight + ' '}
          {userSetting?.mu === '1' ? 'kg' : 'lbs'}
        </Text>
        <View style={styles.mensCon}>
          <Text style={[Gstyles.txt_14_Gray_200]}>{getDate(index)}</Text>
          {userSetting?.sex === '1' && (
            <View
              style={[
                styles.svgMens,
                // {
                //   backgroundColor:
                //     comps[index]?.mens == 3
                //       ? Colors.RED_600
                //       : Colors.YELLOW_400,
                // },
                // {
                //   display:
                //     comps[index]?.mens == 2 || comps[index]?.mens == 3
                //       ? 'flex'
                //       : 'none',
                // },
              ]}></View>
          )}
        </View>
        <Text style={Gstyles.txt_11_Gray_400} numberOfLines={2}>
          {findWPName()}
        </Text>
      </View>
    );
  },
);
export default ProgressPicCompareImage;
const styles = StyleSheet.create({
  subCon: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
    marginTop: verticalScale(space_16),
  },
  imageS: {
    height: '100%',
    width: '100%',
    borderRadius: 10,
  },
  imageBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    justifyContent: 'space-evenly',
    marginTop: verticalScale(space_32),
  },
  unitText: {
    paddingTop: verticalScale(space_12),
  },
  imageBox1: {
    height: verticalScale(300),
    width: scale(170),
    borderRadius: 10,
    alignItems: 'center',
  },
  centerS: {
    alignItems: 'center',
  },
  imgS: {
    height: verticalScale(h * 0.2),
    width: '70%',
    borderRadius: 8,
    left: -scale(space_60),
    top: verticalScale(space_20),
  },
  svgMens: {
    backgroundColor: Colors.YELLOW_400,
    borderRadius: 100,
    marginBottom: verticalScale(space_8),
    marginLeft: scale(2),
    height: verticalScale(2),
    paddingHorizontal: scale(space_4),
    paddingVertical: verticalScale(space_4),
  },
  mensCon: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewImage: {
    alignItems: 'center',
    justifyContent: 'flex-start',
    flexDirection: 'row',
    marginTop: verticalScale(space_8),
    width: '40%',
    height: '100%',
  },
});
