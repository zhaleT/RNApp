import * as React from 'react';
import Svg, {Path, Defs, Rect, G, ClipPath} from 'react-native-svg';

export default function SearchSvg({}: {}) {
  return (
    <Svg width="25" height="24" viewBox="0 0 25 24" fill="none">
      <G clip-path="url(#clip0_1948_41281)">
        <G clip-path="url(#clip1_1948_41281)">
          <Path
            d="M1.46094 8.5C1.46094 10.6217 2.30379 12.6566 3.80408 14.1569C5.30437 15.6571 7.33921 16.5 9.46094 16.5C11.5827 16.5 13.6175 15.6571 15.1178 14.1569C16.6181 12.6566 17.4609 10.6217 17.4609 8.5C17.4609 6.37827 16.6181 4.34344 15.1178 2.84315C13.6175 1.34285 11.5827 0.5 9.46094 0.5C7.33921 0.5 5.30437 1.34285 3.80408 2.84315C2.30379 4.34344 1.46094 6.37827 1.46094 8.5V8.5Z"
            stroke="#848C94"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <Path
            d="M15.1172 14.1558L24.4612 23.4998"
            stroke="#848C94"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </G>
      </G>
      <Defs>
        <ClipPath id="clip0_1948_41281">
          <Rect
            width="24"
            height="24"
            fill="white"
            transform="translate(0.960938)"
          />
        </ClipPath>
        <ClipPath id="clip1_1948_41281">
          <Rect
            width="24"
            height="24"
            fill="white"
            transform="translate(0.960938)"
          />
        </ClipPath>
      </Defs>
    </Svg>
  );
}
