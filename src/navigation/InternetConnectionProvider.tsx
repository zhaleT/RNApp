import React, {createContext, useState, useEffect, ReactNode} from 'react';
import NetInfo, {NetInfoState} from '@react-native-community/netinfo';
import {saveUserMesocycleAllDB} from '~/services/userMesocycleAllDB';
import {syncAllData} from '~/services/sqllite/db';

interface InternetConnectionContextProps {
  isConnected: boolean | null;
}

export const InternetConnectionContext =
  createContext<InternetConnectionContextProps>({
    isConnected: null,
  });

interface InternetConnectionProviderProps {
  children: ReactNode;
}

export function InternetConnectionProvider({
  children,
}: InternetConnectionProviderProps) {
  const [isConnected, setIsConnected] = useState<boolean | null>(null);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state: NetInfoState) => {
      setIsConnected(state.isConnected);
    });

    // Fetch initial state
    NetInfo.fetch().then((state: NetInfoState) => {
      setIsConnected(state.isConnected);
    });

    return () => {
      unsubscribe();
    };
  }, []);
  // Run a function whenever `isConnected` changes
  useEffect(() => {
    if (isConnected !== null && isConnected) {
      console.log(`Internet connection status changed: ${isConnected}`);
      // Call your function here
      syncAllData();
      // saveUserMesocycleAllDB();
    }
  }, [isConnected]);
  return (
    <InternetConnectionContext.Provider value={{isConnected}}>
      {children}
    </InternetConnectionContext.Provider>
  );
}
