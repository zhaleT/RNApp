import React from 'react';
import {View, StyleSheet, Text} from 'react-native';
import {space_20, space_8} from '~/constants';
import {Gstyles} from '~/style/Gstyles';
import {verticalScale} from '~/utils/styles';

export default function index(props) {
  const {
    workMinutes,
    workSeconds,
    restMinutes,
    restSeconds,
    currentSet,
    numberOfSets,
  } = props;
  const Title = ({text}) => (
    <Text style={[Gstyles.txt_16_Gray_100, props.style]}>{text}</Text>
  );
  const Interval = ({min, sec}) => (
    <Text style={[Gstyles.txt_20_Gray_100, styles.bigNumbers]}>
      {min}:{sec}
    </Text>
  );

  return (
    <View style={styles.container}>
      <View style={styles.contentBox}>
        <Title text="Work Interval" />
        <Interval min={workMinutes} sec={workSeconds} />
      </View>

      <View style={styles.contentBox}>
        <Title text="Sets" />
        <View style={{display: 'flex', flexDirection: 'row'}}>
          <Text style={[Gstyles.header_20_Green_100, styles.currentSet]}>
            {currentSet}
          </Text>
          <Text style={[Gstyles.txt_20_Gray_100, styles.bigNumbers]}>
            {' '}
            / {numberOfSets}
          </Text>
        </View>
      </View>

      <View style={styles.contentBox}>
        <Title text="Rest Interval" />
        <Interval min={restMinutes} sec={restSeconds} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    width: '95%',
    display: 'flex',
    marginBottom: verticalScale(space_20),
  },
  contentBox: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bigNumbers: {
    paddingTop: verticalScale(space_8),
  },
  currentSet: {
    paddingTop: verticalScale(space_8),
  },
});
