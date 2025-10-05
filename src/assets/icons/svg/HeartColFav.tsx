import * as React from 'react';
import Svg, {Path} from 'react-native-svg';

export default function HeartColFav({}: {}) {
  return (
    <Svg width="24" height="23" viewBox="0 0 24 23" fill="none">
      <Path
        d="M12 22.5L10.26 20.9174C4.08 15.3185 0 11.6139 0 7.094C0 3.38937 2.904 0.5 6.6 0.5C8.688 0.5 10.692 1.47112 12 2.99373C13.308 1.47112 15.312 0.5 17.4 0.5C21.096 0.5 24 3.38937 24 7.094C24 11.6139 19.92 15.3185 13.74 20.9174L12 22.5Z"
        fill="#D64545"
      />
    </Svg>
  );
}
