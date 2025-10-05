import * as React from 'react';
import Svg, {Path} from 'react-native-svg';

export default function ArrowSvg({}: {}) {
  return (
    <Svg width="8" height="14" viewBox="0 0 8 14" fill="none">
      <Path
        d="M1 1L6.646 6.646C6.69256 6.69245 6.72951 6.74762 6.75471 6.80837C6.77992 6.86911 6.79289 6.93423 6.79289 7C6.79289 7.06577 6.77992 7.13089 6.75471 7.19163C6.72951 7.25238 6.69256 7.30755 6.646 7.354L1 13"
        stroke="black"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </Svg>
  );
}
