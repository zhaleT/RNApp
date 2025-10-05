import {StyleSheet, Text, View, TouchableOpacity} from 'react-native';
import React, {memo} from 'react';
import {scale, verticalScale} from '~/utils/styles';
import {ContainerCardMain, ScrollViewBlur} from '~/components';
import {Colors} from '~/style';
import {Gstyles} from '~/style/Gstyles';
import {headerSize, space_12, space_4, space_8} from '~/constants';
import moment from 'moment';

interface Props {
  data: any[];
  revoke: (id: string) => void;
  setBlur: (value: boolean) => void;
  view: (ownerId: string, email: string) => void;
  clientId: string;
  exit: () => void;
}
interface ItemProps {
  item: any;
  revoke: (id: string) => void;
  view: (ownerId: string, email: string) => void;
  clientId: string;
  exit: () => void;
}
const ViewItem = memo<ItemProps>(
  ({item, revoke, view, clientId, exit}) => {
    return (
      <View key={Math.random() + ''} style={[Gstyles.mainCard]}>
        <ContainerCardMain>
          <View style={[Gstyles.flexDirectionRow, styles.main]}>
            <View>
              <Text style={[Gstyles.txt_13_Green_100, styles.title]}>
                {item.userSettings.email}
              </Text>

              <View style={styles.viewNotes}>
                <Text style={[Gstyles.txt_10_Gray_100]}>Date: </Text>
                <Text style={[Gstyles.txt_8_Purple_200]}>
                  {moment(item.createdAt).format('YYYY-MM-DD')}
                </Text>
              </View>
            </View>
            <View style={Gstyles.flexDirectionRow}>
              <TouchableOpacity onPress={() => revoke(item.id)}>
                <View style={styles.viewrevoke}>
                  <Text
                    style={[
                      Gstyles.txt_10_Gray_300,
                      styles.titleS,
                      {color: Colors.WHITE},
                    ]}>
                    revoke
                  </Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity
                disabled={item.start === 1}
                onPress={() =>
                  clientId !== item.owner_id
                    ? view(item.owner_id, item.email)
                    : exit()
                }>
                <>
                  {clientId === item.owner_id ? (
                    <View style={styles.viewPlay}>
                      <Text style={[Gstyles.txt_10_Gray_300, styles.titleS]}>
                        Exit
                      </Text>
                    </View>
                  ) : (
                    <View style={styles.viewStart}>
                      <Text style={[Gstyles.txt_10_Gray_1000, styles.titleS]}>
                        View
                      </Text>
                    </View>
                  )}
                </>
              </TouchableOpacity>
            </View>
          </View>
        </ContainerCardMain>
      </View>
    );
  },
  (prevProps, nextProps) =>
    prevProps.item === nextProps.item &&
    prevProps.revoke === nextProps.revoke &&
    prevProps.view === nextProps.view &&
    prevProps.clientId === nextProps.clientId &&
    prevProps.exit === nextProps.exit,
);

const ClientsCard: React.FC<Props> = memo(
  props => {
    return (
      <ScrollViewBlur setBlur={props.setBlur} paddinBottom={headerSize + 80}>
        {props.data.map((item, index) => {
          return (
            <ViewItem
              key={index}
              item={item}
              revoke={props.revoke}
              view={props.view}
              clientId={props.clientId}
              exit={props.exit}
            />
          );
        })}
      </ScrollViewBlur>
    );
  },
  (prevProps, nextProps) =>
    prevProps.data === nextProps.data &&
    prevProps.view === nextProps.view &&
    prevProps.setBlur === nextProps.setBlur &&
    prevProps.revoke === nextProps.revoke &&
    prevProps.clientId === nextProps.clientId &&
    prevProps.exit === nextProps.exit,
);
export default ClientsCard;

const styles = StyleSheet.create({
  main: {
    alignItems: 'center',
    justifyContent: 'space-between',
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
  viewrevoke: {
    backgroundColor: Colors.RED_400,
    borderRadius: 92,
    marginHorizontal: scale(space_8),
  },
});
