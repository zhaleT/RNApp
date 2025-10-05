import * as React from 'react';
import Svg, {Path, G, Defs, ClipPath, Rect} from 'react-native-svg';

export default function TrashSvg({
  danger,
  size,
}: {
  danger?: boolean;
  size?: string;
}) {
  const sizeIn = size == 'sm' ? '12' : (size = 'md' ? '16' : '24');
  return (
    <Svg width={sizeIn} height={sizeIn} viewBox="0 0 12 12" fill="none">
      <G>
        <Path
          d="M10.25 1.75V11.25C10.25 11.3826 10.1973 11.5098 10.1036 11.6036C10.0098 11.6973 9.88261 11.75 9.75 11.75H2.25C2.11739 11.75 1.99021 11.6973 1.89645 11.6036C1.80268 11.5098 1.75 11.3826 1.75 11.25V1.75"
          stroke={danger ? '#BA2525' : '#ABB3BB'}
          stroke-width="0.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <Path
          d="M3.75 1.75V0.75C3.75 0.617392 3.80268 0.490215 3.89645 0.396447C3.99021 0.302678 4.11739 0.25 4.25 0.25H7.75C7.88261 0.25 8.00979 0.302678 8.10355 0.396447C8.19732 0.490215 8.25 0.617392 8.25 0.75V1.75"
          stroke={danger ? '#BA2525' : '#ABB3BB'}
          stroke-width="0.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <Path
          d="M0.25 1.75H11.75"
          stroke={danger ? '#BA2525' : '#ABB3BB'}
          stroke-width="0.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <Path
          d="M3.75 3.5V9.5"
          stroke={danger ? '#BA2525' : '#ABB3BB'}
          stroke-width="0.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <Path
          d="M6 3.5V9.5"
          stroke={danger ? '#BA2525' : '#ABB3BB'}
          stroke-width="0.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <Path
          d="M8.25 3.5V9.5"
          stroke={danger ? '#BA2525' : '#ABB3BB'}
          stroke-width="0.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </G>
      <Defs>
        <ClipPath id="clip0_4378_25820">
          <Rect width="12" height="12" fill="white" />
        </ClipPath>
      </Defs>
    </Svg>
  );
}
