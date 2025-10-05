import * as React from 'react';
import Svg, {Path, G, Defs, ClipPath, Rect} from 'react-native-svg';

export default function CheckMSetSvg({
  color,
  colorName,
  colorNameCheck,
  colorNameBorder,
  size,
}: {
  color?: boolean;
  colorName?: string;
  colorNameCheck?: string;
  colorNameBorder?: string;
  size?: string;
}) {
  return (
    <Svg
      width={size ? size : '12'}
      height={size ? size : '12'}
      viewBox="0 0 12 12"
      fill="none">
      <G>
        <Path
          d="M0.375 5.99951C0.375 7.49135 0.967632 8.92209 2.02252 9.97699C3.07742 11.0319 4.50816 11.6245 6 11.6245C7.49184 11.6245 8.92258 11.0319 9.97748 9.97699C11.0324 8.92209 11.625 7.49135 11.625 5.99951C11.625 4.50767 11.0324 3.07693 9.97748 2.02204C8.92258 0.967144 7.49184 0.374512 6 0.374512C4.50816 0.374512 3.07742 0.967144 2.02252 2.02204C0.967632 3.07693 0.375 4.50767 0.375 5.99951Z"
          fill={colorName ? colorName : color ? '#A2EA81' : '#FAEF69'}
          stroke={colorNameBorder ? colorNameBorder : 'black'}
          stroke-width="0.75"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <Path
          d="M3 6.61156L4.225 8.35006C4.27147 8.41947 4.33384 8.47678 4.40692 8.51722C4.48001 8.55765 4.5617 8.58005 4.64518 8.58255C4.72867 8.58504 4.81155 8.56756 4.88692 8.53156C4.96229 8.49556 5.02797 8.44207 5.0785 8.37556L9 3.41406"
          stroke={colorNameCheck ? colorNameCheck : 'black'}
          stroke-width="0.75"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </G>
      <Defs>
        <ClipPath id="clip0_2124_120641">
          <Rect width="12" height="12" fill="white" />
        </ClipPath>
      </Defs>
    </Svg>
  );
}
