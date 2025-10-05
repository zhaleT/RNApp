import {StyleSheet, Text, View, TouchableOpacity} from 'react-native';
import React, {memo} from 'react';
import {scale, verticalScale} from '~/utils/styles';
import {ContainerCardMain, ScrollViewBlur} from '~/components';
import {Colors} from '~/style';
import {navigate} from '~/navigation/Methods';
import {CheckCircleSvg} from '~/assets/icons';
import {Gstyles} from '~/style/Gstyles';
import {headerSize, space_12, space_4} from '~/constants';
import {userMesocycleModel} from '~/store/userMesocycle/userMesocycleSlice';

interface Props {
  data: userMesocycleModel[];
  clickItem: (item: userMesocycleModel) => void;
  setBlur: (value: boolean) => void;
  playMesocycle?: (item: userMesocycleModel) => void;
}
interface ItemProps {
  item: userMesocycleModel;
  clickItem: (item: userMesocycleModel) => void;
  playMesocycle?: (item: userMesocycleModel) => void;
}
const ViewItem = memo<ItemProps>(
  ({item, clickItem, playMesocycle}) => {
    const dataUMD = item.jsonData
      ? JSON.parse(item.jsonData)?.userMesocycleDays?.length
      : 0;
    return (
      <View key={Math.random() + ''} style={[Gstyles.mainCard]}>
        <ContainerCardMain
          onPress={() => {
            clickItem(item);
          }}>
          <View style={[Gstyles.flexDirectionRow, styles.main]}>
            <View>
              <Text style={[Gstyles.txt_13_Green_100, styles.title]}>
                {item.name}
              </Text>
              <Text style={[Gstyles.txt_12_Blue_100, styles.subTitle]}>
                {`${item.weekReload} Weeks- ${Number(dataUMD)} days / Week`}
              </Text>
              {item.notes && (
                <View style={styles.viewNotes}>
                  <Text style={[Gstyles.txt_10_Gray_100]}>Notes: </Text>
                  <Text style={[Gstyles.txt_8_Purple_200]}>{item.notes}</Text>
                </View>
              )}
            </View>
            <View>
              {item.endTime && item.endTime !== '' ? (
                <TouchableOpacity
                  onPress={() =>
                    navigate('TrainingStack', {
                      screen: 'WorkoutHistoryRoot',
                      params: {
                        screen: 'WorkoutHistoryScreen',
                      },
                    })
                  }>
                  <CheckCircleSvg />
                </TouchableOpacity>
              ) : (
                <>
                  {playMesocycle && (
                    <TouchableOpacity
                      disabled={item.start === 1}
                      onPress={() =>
                        !item.start && playMesocycle && playMesocycle(item)
                      }>
                      <>
                        {item.start ? (
                          <View style={styles.viewPlay}>
                            <Text
                              style={[Gstyles.txt_10_Gray_300, styles.titleS]}>
                              In progress
                            </Text>
                          </View>
                        ) : (
                          <View style={styles.viewStart}>
                            <Text
                              style={[Gstyles.txt_10_Gray_1000, styles.titleS]}>
                              Start
                            </Text>
                          </View>
                        )}
                      </>
                    </TouchableOpacity>
                  )}
                </>
              )}
            </View>
          </View>
        </ContainerCardMain>
      </View>
    );
  },
  (prevProps, nextProps) =>
    prevProps.item === nextProps.item &&
    prevProps.clickItem === nextProps.clickItem &&
    prevProps.playMesocycle === nextProps.playMesocycle,
);

const ListMesocycleCard: React.FC<Props> = memo(
  props => {
    return (
      <ScrollViewBlur setBlur={props.setBlur} paddinBottom={headerSize + 80}>
        {props.data.map((item, index) => {
          return (
            <ViewItem
              key={index}
              item={item}
              clickItem={props.clickItem}
              playMesocycle={props.playMesocycle}
            />
          );
        })}
      </ScrollViewBlur>
    );
  },
  (prevProps, nextProps) =>
    prevProps.data === nextProps.data &&
    prevProps.clickItem === nextProps.clickItem &&
    prevProps.setBlur === nextProps.setBlur &&
    prevProps.playMesocycle === nextProps.playMesocycle,
);
export default ListMesocycleCard;

const styles = StyleSheet.create({
  main: {
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: scale(space_12),
    paddingVertical: verticalScale(space_12),
  },
  contentCard: {
    paddingHorizontal: scale(space_12),
    paddingVertical: verticalScale(space_12),
  },
  viewNotes: {
    flexDirection: 'row',
    marginTop: verticalScale(space_4),
    alignItems: 'center',
  },
  title: {
    paddingRight: scale(space_4),
  },
  subTitle: {
    marginTop: verticalScale(space_4),
  },
  viewStart: {
    backgroundColor: Colors.GREEN_100,
    borderRadius: 92,
  },
  titleS: {
    paddingHorizontal: scale(space_12),
    paddingVertical: verticalScale(space_4),
  },
  viewPlay: {
    backgroundColor: Colors.YELLOW_700,
    borderRadius: 92,
  },
});
