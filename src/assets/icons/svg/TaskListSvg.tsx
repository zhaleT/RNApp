import * as React from 'react';
import Svg, {Path} from 'react-native-svg';

export default function TaskListSvg({size}: {size?: string}) {
  const sizeIn = size ? size : '24';
  return (
    <Svg
      x="0px"
      y="0px"
      viewBox="0 0 24 24"
      fill="none"
      width={sizeIn}
      height={sizeIn}>
      <Path
        d="M21.5 3.50003C21.5 3.23481 21.3946 2.98046 21.2071 2.79292C21.0196 2.60539 20.7652 2.50003 20.5 2.50003H15.052C14.7923 1.90735 14.3655 1.40317 13.8238 1.04915C13.2822 0.695128 12.6491 0.506592 12.002 0.506592C11.3549 0.506592 10.7218 0.695128 10.1802 1.04915C9.63851 1.40317 9.21172 1.90735 8.952 2.50003H3.5C3.23478 2.50003 2.98043 2.60539 2.79289 2.79292C2.60536 2.98046 2.5 3.23481 2.5 3.50003V22.5C2.5 22.7652 2.60536 23.0196 2.79289 23.2071C2.98043 23.3947 3.23478 23.5 3.5 23.5H20.5C20.7652 23.5 21.0196 23.3947 21.2071 23.2071C21.3946 23.0196 21.5 22.7652 21.5 22.5V3.50003Z"
        fill="#C77F67"
        stroke="#191919"
        stroke-width="0.666667"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M5.5 20.5H14.58C14.8687 20.4999 15.154 20.4372 15.4162 20.3164C15.6784 20.1956 15.9113 20.0194 16.099 19.8L18.018 17.561C18.328 17.1987 18.4989 16.7378 18.5 16.261V5.5H5.5V20.5Z"
        fill="#E3E3E3"
      />
      <Path d="M5.5 18.4871L18.489 5.49707H5.5V18.4871Z" fill="white" />
      <Path
        d="M5.5 20.5H14.58C14.8687 20.4999 15.154 20.4372 15.4162 20.3164C15.6784 20.1956 15.9113 20.0194 16.099 19.8L18.018 17.561C18.328 17.1987 18.4989 16.7378 18.5 16.261V5.5H5.5V20.5Z"
        stroke="#191919"
        stroke-width="0.666667"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M15.5 8.5H11"
        stroke="#191919"
        stroke-width="0.666667"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M8.5 8.5H9"
        stroke="#191919"
        stroke-width="0.666667"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M15.5 12.5H11"
        stroke="#191919"
        stroke-width="0.666667"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M8.5 12.5H9"
        stroke="#191919"
        stroke-width="0.666667"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M14 16.5H11"
        stroke="#191919"
        stroke-width="0.666667"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M8.5 16.5H9"
        stroke="#191919"
        stroke-width="0.666667"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </Svg>
  );
}
