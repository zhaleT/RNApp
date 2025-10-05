import React, { useEffect } from 'react';
import {
  LogBox,
  Platform,
  UIManager,
  StyleSheet,
  AppState,
} from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import AppNavigator from '~/navigation/AppNavigator';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from './src/store';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { MenuProvider } from 'react-native-popup-menu';
// import codePush from 'react-native-code-push';
import NetInfo from '@react-native-community/netinfo';
import RequestQueue from '~/services/requestQueue';

// Ignore warning messages
LogBox.ignoreLogs([
  'ViewPropTypes will be removed',
  'ColorPropType will be removed',
]);

if (
  Platform.OS === 'android' &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}
function App(): JSX.Element {
  const requestQueue = new RequestQueue(); // ایجاد نمونه از RequestQueue
  useEffect(() => {
    const intervalId = setInterval(() => {
      NetInfo.fetch().then(state => {
        if (state.isConnected) {
          requestQueue.processQueue();
        } else {
          console.log('No internet connection.');
        }
      });
    }, 60000);

    // Cleanup function
    return () => {
      clearInterval(intervalId); // پاک کردن interval
    };
  }, []);
  if (typeof global.structuredClone !== 'function') {
    global.structuredClone = function (obj) {
      if (obj === null || typeof obj !== 'object') {
        return obj;
      }
      return JSON.parse(JSON.stringify(obj));
    };
  }
  useEffect(() => {
    // تست worklet
    const testWorklet = () => {
      'worklet';
      console.log('✅ Worklets working!');
    };

    try {
      testWorklet();
    } catch (error) {
      console.log('❌ Worklets error:', error);
    }
  }, []);
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <GestureHandlerRootView style={styles.flex1}>
          <MenuProvider>
            <BottomSheetModalProvider>
              <AppNavigator />
            </BottomSheetModalProvider>
          </MenuProvider>
        </GestureHandlerRootView>
      </PersistGate>
    </Provider>
  );
}

export default App;

const styles = StyleSheet.create({
  flex1: { flex: 1 },
});
