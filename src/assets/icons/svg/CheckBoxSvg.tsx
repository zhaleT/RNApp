import * as React from 'react';
import Svg, {Path, Rect} from 'react-native-svg';

export default function CheckBoxSvg({size}: {size?: string}) {
  return (
    <Svg
      width={size ? size : '24'}
      height={size ? size : '24'}
      viewBox="0 0 24 24"
      fill="none">
      <Rect width={'24'} height={'24'} rx="4" fill="#004040" />
      <Path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M17.8402 7.44714C18.1455 7.72703 18.1662 8.20146 17.8863 8.5068L10.5529 16.5068C10.4147 16.6576 10.2209 16.7454 10.0164 16.7498C9.81186 16.7543 9.6144 16.675 9.46975 16.5303L6.13642 13.197C5.84352 12.9041 5.84352 12.4292 6.13642 12.1363C6.42931 11.8434 6.90418 11.8434 7.19708 12.1363L9.97652 14.9158L16.7805 7.49321C17.0604 7.18787 17.5349 7.16724 17.8402 7.44714Z"
        fill="white"
      />
    </Svg>
  );
}
