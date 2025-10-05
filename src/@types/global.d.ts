import {ReactNode} from 'react';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';

declare global {
  type ReactChildren = {
    children?: ReactNode;
  };

  type NavigationProp = NativeStackNavigationProp;
}
