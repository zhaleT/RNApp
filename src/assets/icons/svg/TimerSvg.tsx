import * as React from 'react';
import Svg, {Path} from 'react-native-svg';

export default function TimerSvg({size}: {size?: string}) {
  return (
    <Svg
      x="0px"
      y="0px"
      viewBox="0 0 24 24"
      fill="none"
      width={size ? size : '24'}
      height={size ? size : '24'}>
      <Path d="M13.5 0.500977H10.5V4.61898H13.5V0.500977Z" fill="#E3E3E3" />
      <Path d="M12 0.500977H10.5V4.61898H12V0.500977Z" fill="white" />
      <Path
        d="M10.5 4.61798V0.500977H13.5V4.61898"
        stroke="#191919"
        stroke-width="0.416667"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M12 23.501C17.2467 23.501 21.5 19.2477 21.5 14.001C21.5 8.75427 17.2467 4.50098 12 4.50098C6.75329 4.50098 2.5 8.75427 2.5 14.001C2.5 19.2477 6.75329 23.501 12 23.501Z"
        fill="#66E1FF"
      />
      <Path
        d="M5.28197 20.7181C3.50038 18.9364 2.49954 16.5199 2.49963 14.0002C2.49973 11.4806 3.50074 9.06417 5.28247 7.28258C7.06419 5.50099 9.48068 4.50015 12.0004 4.50024C14.52 4.50034 16.9364 5.50135 18.718 7.28308L5.28197 20.7181Z"
        fill="#C2F3FF"
      />
      <Path
        d="M12 23.501C17.2467 23.501 21.5 19.2477 21.5 14.001C21.5 8.75427 17.2467 4.50098 12 4.50098C6.75329 4.50098 2.5 8.75427 2.5 14.001C2.5 19.2477 6.75329 23.501 12 23.501Z"
        stroke="#191919"
        stroke-width="0.416667"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M9 0.500977H15"
        stroke="#191919"
        stroke-width="0.416667"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M18.717 7.28398L20.5 5.50098"
        stroke="#191919"
        stroke-width="0.416667"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M20 5.00098L21 6.00098"
        stroke="#191919"
        stroke-width="0.416667"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M12 14.001L7.5 9.50098"
        stroke="#191919"
        stroke-width="0.416667"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </Svg>
  );
}
