import * as React from 'react';
import Svg, {Path, G, Defs, Rect, ClipPath} from 'react-native-svg';
export default function CheckCircleSvg({size}: {size?: string}) {
  return (
    <Svg
      width={size ? size : '12'}
      height={size ? size : '13'}
      viewBox="0 0 12 13"
      fill="none">
      <G clip-Path="url(#clip0_10063_48947)">
        <Path
          d="M0.375 6.49951C0.375 7.99135 0.967632 9.42209 2.02252 10.477C3.07742 11.5319 4.50816 12.1245 6 12.1245C7.49184 12.1245 8.92258 11.5319 9.97748 10.477C11.0324 9.42209 11.625 7.99135 11.625 6.49951C11.625 5.00767 11.0324 3.57693 9.97748 2.52204C8.92258 1.46714 7.49184 0.874512 6 0.874512C4.50816 0.874512 3.07742 1.46714 2.02252 2.52204C0.967632 3.57693 0.375 5.00767 0.375 6.49951Z"
          fill="#A2EA81"
          stroke="black"
          stroke-width="0.75"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <Path
          d="M3 7.11156L4.225 8.85006C4.27147 8.91947 4.33384 8.97678 4.40692 9.01722C4.48001 9.05765 4.5617 9.08005 4.64518 9.08255C4.72867 9.08504 4.81155 9.06756 4.88692 9.03156C4.96229 8.99556 5.02797 8.94207 5.0785 8.87556L9 3.91406"
          stroke="black"
          stroke-width="0.75"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </G>
      <Defs>
        <ClipPath id="clip0_10063_48947">
          <Rect
            width="12"
            height="12"
            fill="white"
            transform="translate(0 0.5)"
          />
        </ClipPath>
      </Defs>
    </Svg>
  );
}
