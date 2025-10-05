import {StyleSheet, Text, View} from 'react-native';
import React, {memo} from 'react';
import {ContainerCardMain} from '~/components';
import {space_12, space_4, space_8} from '~/constants';
import {Gstyles} from '~/style/Gstyles';
import {scale, verticalScale} from '~/utils/styles';

interface Props {
  title: string;
  svg: any;
  text: string;
}
const PreviewDie: React.FC<Props> = memo((props: Props) => {
  return (
    <ContainerCardMain disable>
      <View style={styles.containerSleep}>
        <View style={styles.content}>
          {props.svg}
          <Text style={[Gstyles.txt_13_bold_Green_100, {left: scale(space_4)}]}>
            {props.title}
          </Text>
        </View>
        <Text style={Gstyles.txt_13_bold_Green_100}>{props.text}</Text>
      </View>
    </ContainerCardMain>
  );
});
export default PreviewDie;
const styles = StyleSheet.create({
  containerSleep: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: scale(space_12),
    paddingVertical: verticalScale(space_12),
  },
  content: {
    flexDirection: 'row',
    left: scale(space_4),
    alignItems: 'center',
  },
  title: {top: verticalScale(space_4), left: scale(space_8)},
});
