import * as React from 'react';
import Svg, {Path, G, Defs, ClipPath, Rect} from 'react-native-svg';
import {scale} from '~/utils/styles';

export default function PencilSvg({
  size,
  color,
}: {
  size?: string;
  color?: boolean;
}) {
  const sizeIn =
    size == 'sm' ? scale(12) : (size = 'md' ? scale(16) : scale(24));
  return (
    <Svg width={sizeIn} height={sizeIn} viewBox="0 0 24 25" fill="none">
      <G clip-path="url(#clip0_4675_70186)">
        <Path
          d="M17.69 2.98804L21.933 7.23104L6.88301 22.281L2.64001 18.038L17.69 2.98804Z"
          fill={color ? '#FFEF5E' : '#E7E7E7'}
        />
        <Path
          d="M17.6905 2.98828L2.64099 18.0389L4.76168 20.1594L19.8112 5.10882L17.6905 2.98828Z"
          fill={color ? '#FFF9BF' : '#F6F6F6'}
        />
        <Path
          d="M17.69 2.98804L21.933 7.23104L6.88301 22.281L2.64001 18.038L17.69 2.98804Z"
          stroke={color ? '#191919' : 'black'}
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <Path
          d="M2.63894 18.0381L0.517944 24.4021L6.88194 22.2811L2.63894 18.0381Z"
          fill={color ? '#FFBC44' : '#BCBCBC'}
        />
        <Path
          d="M2.63894 18.0381L0.517944 24.4021L4.76094 20.1591L2.63894 18.0381Z"
          fill={color ? '#FFDDA1' : '#E0E0E0'}
        />
        <Path
          d="M2.63894 18.0381L0.517944 24.4021L6.88194 22.2811L2.63894 18.0381Z"
          stroke={color ? '#191919' : 'black'}
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <Path
          d="M21.9319 7.22909L17.6899 2.98709L18.3999 2.28009C18.9692 1.75319 19.7204 1.46724 20.4959 1.48225C21.2714 1.49727 22.011 1.81208 22.5594 2.36062C23.1078 2.90916 23.4224 3.6488 23.4373 4.42433C23.4521 5.19985 23.166 5.95098 22.6389 6.52009L21.9319 7.22909Z"
          fill={color ? '#FF808C' : '#989898'}
        />
        <Path
          d="M22.6 2.32014C22.0445 1.76509 21.2934 1.45 20.5082 1.44252C19.7229 1.43504 18.966 1.73577 18.4 2.28014L17.693 2.98714L19.815 5.10814L22.6 2.32014Z"
          fill={color ? '#FFBFC5' : '#CECECE'}
        />
        <Path
          d="M21.9319 7.22909L17.6899 2.98709L18.3999 2.28009C18.9692 1.75319 19.7204 1.46724 20.4959 1.48225C21.2714 1.49727 22.011 1.81208 22.5594 2.36062C23.1078 2.90916 23.4224 3.6488 23.4373 4.42433C23.4521 5.19985 23.166 5.95098 22.6389 6.52009L21.9319 7.22909Z"
          stroke={color ? '#191919' : 'black'}
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </G>
      <Defs>
        <ClipPath id="clip0_4675_70186">
          <Rect
            width="24"
            height="24"
            fill="white"
            transform="translate(0 0.920166)"
          />
        </ClipPath>
      </Defs>
    </Svg>
  );
}
