import * as React from 'react';
import Svg, {Path} from 'react-native-svg';
import {Colors} from '~/style';
export default function HeightSvg({color}: {color?: boolean}) {
  return (
    <Svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <Path
        d="M9.5 14.489H22.5C22.7652 14.489 23.0196 14.5944 23.2071 14.7819C23.3946 14.9694 23.5 15.2238 23.5 15.489V21.489C23.5 21.7542 23.3946 22.0086 23.2071 22.1961C23.0196 22.3837 22.7652 22.489 22.5 22.489H10.5C10.2348 22.489 9.98043 22.3837 9.79289 22.1961C9.60536 22.0086 9.5 21.7542 9.5 21.489V14.489Z"
        fill="#FFEF5E"
      />
      <Path
        d="M9.5 14.489V21.489C9.5 21.7542 9.60536 22.0086 9.79289 22.1961C9.98043 22.3837 10.2348 22.489 10.5 22.489H12.207L20.207 14.489H9.5Z"
        fill="#5E6368"
      />
      <Path
        d="M22.5 2.48999V9.48999H3.5V1.48999H21.5C21.7652 1.48999 22.0196 1.59535 22.2071 1.78288C22.3946 1.97042 22.5 2.22477 22.5 2.48999Z"
        fill="#FFEF5E"
      />
      <Path d="M3.5 1.48999V9.48999H7.643L15.643 1.48999H3.5Z" fill="#FFF9BF" />
      <Path
        d="M3.5 1.48999V9.48999H1.5C1.23478 9.48999 0.98043 9.38463 0.792893 9.1971C0.605357 9.00956 0.5 8.75521 0.5 8.48999V2.48999C0.5 2.22477 0.605357 1.97042 0.792893 1.78288C0.98043 1.59535 1.23478 1.48999 1.5 1.48999H3.5Z"
        fill="#FF808C"
        stroke={color ? Colors.GRAY_500 : '#191919'}
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M22.5 2.48999V9.48999H3.5V1.48999H21.5C21.7652 1.48999 22.0196 1.59535 22.2071 1.78288C22.3946 1.97042 22.5 2.22477 22.5 2.48999Z"
        stroke={color ? Colors.GRAY_500 : '#191919'}
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M9.5 14.489H22.5C22.7652 14.489 23.0196 14.5944 23.2071 14.7819C23.3946 14.9694 23.5 15.2238 23.5 15.489V21.489C23.5 21.7542 23.3946 22.0086 23.2071 22.1961C23.0196 22.3837 22.7652 22.489 22.5 22.489H10.5C10.2348 22.489 9.98043 22.3837 9.79289 22.1961C9.60536 22.0086 9.5 21.7542 9.5 21.489V14.489Z"
        stroke={color ? Colors.GRAY_500 : '#191919'}
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M7.49899 1.48901V4.48901"
        stroke={color ? Colors.GRAY_500 : '#191919'}
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M11.499 1.48901V4.48901"
        stroke={color ? Colors.GRAY_500 : '#191919'}
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M15.499 1.48901V4.48901"
        stroke={color ? Colors.GRAY_500 : '#191919'}
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M12.999 14.489V17.489"
        stroke={color ? Colors.GRAY_500 : '#191919'}
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M16.999 14.489V17.489"
        stroke={color ? Colors.GRAY_500 : '#191919'}
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M20.999 14.489V17.489"
        stroke={color ? Colors.GRAY_500 : '#191919'}
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M19.499 1.48901V4.48901"
        stroke={color ? Colors.GRAY_500 : '#191919'}
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M17.499 14.489L22.499 9.48901H14.499L9.49899 14.489H17.499Z"
        fill="#E3E3E3"
        stroke={color ? Colors.GRAY_500 : '#191919'}
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </Svg>
  );
}
