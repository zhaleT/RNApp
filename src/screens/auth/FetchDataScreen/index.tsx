import {StyleSheet, Dimensions, View, Image, StatusBar} from 'react-native';
import React from 'react';
import * as Progress from 'react-native-progress';
import {Colors} from '~/style';
import NoConnections from '~/components/molecules/NoConnections';
import hook from './hook/index';
import {sculpLogin} from '~/constants';
const {width} = Dimensions.get('window');
export default function FetchData() {
  const {persent, isOffline, setOfflineStatus} = hook();
  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor={'transparent'}
        barStyle="dark-content"
        translucent={true}
      />
      <Image
        style={[styles.imageStyle]}
        resizeMode="stretch"
        source={sculpLogin}
      />
      <Progress.Bar
        height={15}
        color={Colors.GREEN_100}
        progress={persent}
        width={width}
      />
      <NoConnections show={isOffline} onPress={() => setOfflineStatus(false)} />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    height: '100%',
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-end',
  },
  imageStyle: {
    width: '100%',
    height: Dimensions.get('screen').height,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    position: 'absolute',
    top: 0,
    left: 0,
  },
  mainContainer: {
    position: 'absolute',
    bottom: 0,
    backgroundColor: '#00000090',
    alignItems: 'center',
    justifyContent: 'center',
    display: 'flex',
  },
});
