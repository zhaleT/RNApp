import * as React from 'react';
import Svg, {Path} from 'react-native-svg';
import {Colors} from '~/style';

export default function ProfileSvg({color}: {color?: boolean}) {
  return (
    <Svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <Path
        d="M21 0.5H3C2.44772 0.5 2 0.947715 2 1.5V22.5C2 23.0523 2.44772 23.5 3 23.5H21C21.5523 23.5 22 23.0523 22 22.5V1.5C22 0.947715 21.5523 0.5 21 0.5Z"
        stroke={color ? Colors.GRAY_500 : 'black'}
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M19 3.5H5V20.5H19V3.5Z"
        fill="white"
        stroke={color ? Colors.GRAY_500 : 'black'}
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M17.5 17.22C17.5 17.22 15.48 16.327 14.068 15.805C13.142 15.46 13.274 13.898 13.81 13.311C14.2739 12.8562 14.6282 12.3019 14.8463 11.69C15.0645 11.0782 15.1406 10.4247 15.069 9.77903C15.1086 9.35638 15.0581 8.93013 14.9208 8.52845C14.7835 8.12677 14.5625 7.75881 14.2724 7.44888C13.9823 7.13895 13.6298 6.89411 13.238 6.73054C12.8463 6.56698 12.4243 6.48841 12 6.50003C11.5757 6.48841 11.1537 6.56698 10.762 6.73054C10.3702 6.89411 10.0177 7.13895 9.7276 7.44888C9.43752 7.75881 9.21651 8.12677 9.07919 8.52845C8.94187 8.93013 8.89136 9.35638 8.931 9.77903C8.8594 10.4247 8.93554 11.0782 9.15365 11.69C9.37176 12.3019 9.72615 12.8562 10.19 13.311C10.726 13.898 10.858 15.46 9.932 15.805C8.52 16.327 6.5 17.22 6.5 17.22"
        stroke={color ? Colors.GRAY_500 : 'black'}
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </Svg>
  );
}
