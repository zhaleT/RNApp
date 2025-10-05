import * as React from 'react';
import {View} from 'react-native';
import Svg, {Path, G} from 'react-native-svg';
import {verticalScale} from '~/utils/styles';

export default function ErrorWrnSvg({
  size,
  color,
}: {
  size?: string;
  color?: string;
}) {
  const sizeI = size == 'larg' ? '18' : '12';
  return (
    <View style={{paddingTop: verticalScale(3)}}>
      <Svg width={sizeI} height={sizeI} viewBox="0 0 12 12" fill="none">
        <Path
          d="M6 6.66667V3M6 8.33333C5.90796 8.33333 5.83333 8.25871 5.83333 8.16667C5.83333 8.07462 5.90796 8 6 8C6.09204 8 6.16667 8.07462 6.16667 8.16667C6.16667 8.25871 6.09204 8.33333 6 8.33333ZM6 11C8.76142 11 11 8.76142 11 6C11 3.23858 8.76142 1 6 1C3.23858 1 1 3.23858 1 6C1 8.76142 3.23858 11 6 11Z"
          stroke={color ? color : '#BA2525'}
          stroke-width="0.521739"
          stroke-miterlimit="10"
          stroke-linecap="round"
        />
      </Svg>
    </View>
  );
}
