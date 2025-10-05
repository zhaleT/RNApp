import * as React from 'react';
import Svg, {Path} from 'react-native-svg';

export default function Hourglass({size}: {size?: string}) {
  return (
    <Svg
      fill="none"
      viewBox="0 0 48 48"
      height={size ? size : '15'}
      width={size ? size : '15'}>
      <Path
        stroke="#191919"
        stroke-linecap="round"
        stroke-linejoin="round"
        d="M7 1.002h34"
        stroke-width="1"
      />
      <Path
        stroke="#191919"
        stroke-linecap="round"
        stroke-linejoin="round"
        d="M7 47.002h34"
        stroke-width="1"
      />
      <Path
        fill="#66e1ff"
        d="m24 33 6 6h7v-2a13 13 0 1 0 -26 0v2H18l6 -6Z"
        stroke-width="1"
      />
      <Path
        fill="#c2f3ff"
        d="M24 24a13 13 0 0 0 -13 13v2H18l6 -6V24Z"
        stroke-width="1"
      />
      <Path
        fill="#ffef5e"
        d="m30 39.002 -6 -6 -6 6H11v8h26v-8H30Z"
        stroke-width="1"
      />
      <Path fill="#fff9bf" d="m24 33.002 -6 6H11v8H24v-14Z" stroke-width="1" />
      <Path
        stroke="#191919"
        stroke-linecap="round"
        stroke-linejoin="round"
        d="m30 39.002 -6 -6 -6 6H11v8h26v-8H30Z"
        stroke-width="1"
      />
      <Path
        fill="#66e1ff"
        d="M37 11v-10h-26v10c0 2.9 0.972 5.72 2.766 8h20.466a12.934 12.934 0 0 0 2.768 -8Z"
        stroke-width="1"
      />
      <Path
        fill="#c2f3ff"
        d="M24 1H11v10c0 2.9 0.972 5.72 2.766 8H24v-18Z"
        stroke-width="1"
      />
      <Path
        stroke="#191919"
        stroke-linecap="round"
        stroke-linejoin="round"
        d="M37 11v-10h-26v10c0 2.9 0.972 5.72 2.766 8h20.466a12.934 12.934 0 0 0 2.768 -8v0Z"
        stroke-width="1"
      />
      <Path
        fill="#ffef5e"
        d="M13.766 19a12.97 12.97 0 0 0 20.466 0H13.766Z"
        stroke-width="1"
      />
      <Path
        fill="#fff9bf"
        d="M24 19H13.766A12.964 12.964 0 0 0 24 24V19Z"
        stroke-width="1"
      />
      <Path
        stroke="#191919"
        stroke-linecap="round"
        stroke-linejoin="round"
        d="M13.766 19a12.97 12.97 0 0 0 20.466 0H13.766Z"
        stroke-width="1"
      />
      <Path
        stroke="#191919"
        stroke-linecap="round"
        stroke-linejoin="round"
        d="m24 33 6 6h7v-2a13 13 0 1 0 -26 0v2H18l6 -6Z"
        stroke-width="1"
      />
    </Svg>
  );
}
