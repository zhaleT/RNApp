import * as React from 'react';
import Svg, {Path, G} from 'react-native-svg';
import {scale} from '~/utils/styles';

export default function BarcodeSvg({}: {}) {
  return (
    <Svg width={scale(24)} height={scale(24)} viewBox="0 0 24 24" fill="none">
      <Path
        d="M21.1882 5.76074H2.81125C2.38046 5.76074 2.03125 6.10995 2.03125 6.54074V17.4588C2.03125 17.8896 2.38046 18.2388 2.81125 18.2388H21.1882C21.619 18.2388 21.9682 17.8896 21.9682 17.4588V6.54074C21.9682 6.10995 21.619 5.76074 21.1882 5.76074Z"
        fill="#78EB7B"
      />
      <Path
        d="M2.81125 5.76074C2.60438 5.76074 2.40598 5.84291 2.2597 5.98919C2.11342 6.13547 2.03125 6.33387 2.03125 6.54074V17.4588C2.0317 17.6157 2.07973 17.7688 2.169 17.8979C2.25826 18.027 2.38457 18.126 2.53125 18.1818L15.9502 5.76074H2.81125Z"
        fill="#C9F7CA"
      />
      <Path
        d="M5.5 8.75V15.25"
        stroke="#191919"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M18.5 8.75V15.25"
        stroke="#191919"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M7.5 8.75V12.75"
        stroke="#191919"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M12.5 8.75V12.75"
        stroke="#191919"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M14.5 8.75V12.75"
        stroke="#191919"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M9.5 8.75V12.75"
        stroke="#191919"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M16.5 8.75V12.75"
        stroke="#191919"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M7.5 15.25V14.75"
        stroke="#191919"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M9.5 15.25V14.75"
        stroke="#191919"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M12.5 15.25V14.75"
        stroke="#191919"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M14.5 15.25V14.75"
        stroke="#191919"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M16.5 15.25V14.75"
        stroke="#191919"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M0.5 7V5C0.5 4.73478 0.605357 4.48043 0.792893 4.29289C0.98043 4.10536 1.23478 4 1.5 4H3.5"
        stroke="#191919"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M3.5 20H1.5C1.23478 20 0.98043 19.8946 0.792893 19.7071C0.605357 19.5196 0.5 19.2652 0.5 19V17"
        stroke="#191919"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M23.5 17V19C23.5 19.2652 23.3946 19.5196 23.2071 19.7071C23.0196 19.8946 22.7652 20 22.5 20H20.5"
        stroke="#191919"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M20.5 4H22.5C22.7652 4 23.0196 4.10536 23.2071 4.29289C23.3946 4.48043 23.5 4.73478 23.5 5V7"
        stroke="#191919"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </Svg>
  );
}
