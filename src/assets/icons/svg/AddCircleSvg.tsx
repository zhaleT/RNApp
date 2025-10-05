import * as React from 'react';
import Svg, {G, Path} from 'react-native-svg';

export default function AddCircle({size}: {size?: string}) {
  return (
    <Svg
      viewBox="0 0 40 40"
      id="Add-2--Streamline-Stickies.svg"
      height={size ? size : '40'}
      width={size ? size : '40'}>
      <G>
        <Path
          d="M0.41 20a19.59 19.5 0 1 0 39.18 0A19.59 19.5 0 1 0 0.41 20"
          fill="#277b38"
          stroke="#373335"
          stroke-miterlimit="10"
          stroke-width="1"
        />
        <Path
          d="M31 16.28c-0.62 -0.45 -3.55 -0.65 -6.53 -0.73 -0.08 -3 -0.28 -5.88 -0.73 -6.5C23.39 8.1 21.54 8 20 8s-3.39 0.1 -3.74 1.05c-0.45 0.62 -0.64 3.53 -0.73 6.5 -3 0.08 -5.91 0.28 -6.53 0.73 -1 0.35 -1.06 2.19 -1.06 3.72S8 23.37 9 23.72c0.62 0.45 3.55 0.65 6.53 0.73 0.09 3 0.28 5.88 0.73 6.5 0.35 0.95 2.2 1.05 3.74 1.05s3.39 -0.1 3.74 -1.05c0.45 -0.62 0.65 -3.53 0.73 -6.5 3 -0.08 5.91 -0.28 6.53 -0.73 1 -0.35 1.06 -2.19 1.06 -3.72S32 16.63 31 16.28Z"
          fill="#ffffff"
          stroke="#373335"
          stroke-miterlimit="10"
          stroke-width="1"
        />
        <Path
          d="M27.84 4.75a15.22 15.22 0 0 1 5.28 3.73"
          fill="none"
          stroke="#ffffff"
          stroke-linecap="round"
          stroke-miterlimit="10"
          stroke-width="1"
        />
      </G>
    </Svg>
  );
}
