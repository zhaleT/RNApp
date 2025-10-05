import React, {memo} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {Colors} from '~/style';
import {Gstyles} from '~/style/Gstyles';
import {space_20, space_4, space_52} from '~/constants';
import {scale, verticalScale} from '~/utils/styles';
import {HeaderCardProps} from '~/types/workoutHistory';

const HeaderCard: React.FC<HeaderCardProps> = memo(
  function HeaderCard({name, name1, time}: HeaderCardProps) {
    if (name === 'Cardio') {
      return (
        <View style={[styles.main]}>
          <View style={[styles.nameLog]}>
            <Text style={[styles.nameLogText]}>
              {name?.length > 24 ? name?.substring(0, 24) + '...' : name}
            </Text>

            {time && <Text style={styles.dateLogText}>{time} </Text>}
          </View>
        </View>
      );
    } else {
      return (
        <View style={[styles.main]}>
          <View style={[styles.nameLog]}>
            <View style={styles.maintxt}>
              <Text style={[Gstyles.txt_16_Gray_100, styles.nameLogText]}>
                {name?.length > 24 ? name?.substring(0, 24) + '...' : name}
              </Text>
              {name1 && name1 !== '' && (
                <Text
                  style={[
                    Gstyles.txt_13_Gray_100,
                    styles.nameLogText,
                    {marginTop: verticalScale(space_4)},
                  ]}>
                  {name1}
                </Text>
              )}
            </View>
            {time && (
              <Text style={[Gstyles.txt_16_Gray_100, styles.dateLogText]}>
                {time}{' '}
              </Text>
            )}
          </View>
        </View>
      );
    }
  },
  (prevProps, nextProps) => {
    return (
      prevProps.name === nextProps.name &&
      prevProps.name1 === nextProps.name1 &&
      prevProps.time === nextProps.time
    );
  },
);
const styles = StyleSheet.create({
  nameLogText: {
    color: Colors.GRAY_1000,
  },
  dateLogText: {
    color: Colors.GRAY_1000,
  },
  nameLog: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  main: {
    backgroundColor: Colors.GREEN_100,
    marginBottom: verticalScale(space_20),
    paddingHorizontal: scale(space_20),
    width: '100%',
    height: verticalScale(space_52),
    borderRadius: 10,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  maintxt: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default HeaderCard;
