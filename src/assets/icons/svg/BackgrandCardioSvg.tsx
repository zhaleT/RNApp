import * as React from 'react';
import Svg, {Ellipse, Defs, RadialGradient, Stop} from 'react-native-svg';

export default function BackgrandCardioSvg() {
  return (
    <Svg width="83%" height="65%">
      <Defs>
        <RadialGradient id="grad" cx="50%" cy="50%" r="100%" fx="50%" fy="50%">
          <Stop offset="0%" stopColor="#009893" />
          <Stop offset="50%" stopColor="#fbfbfb" />
        </RadialGradient>
      </Defs>
      <Ellipse cx="50%" cy="20%" rx="40%" ry="17%" fill="url(#grad)" />
    </Svg>
  );
}
