import * as React from 'react';
import Svg, {Path, G} from 'react-native-svg';

export default function QuestionHelpSvg({
  color,
  width,
  height,
}: {
  color?: string;
  width?: string;
  height?: string;
}) {
  return (
    <Svg
      width={width ? width : '48'}
      height={height ? height : '48'}
      fill="none">
      <G clip-path="url(#clip0_12094_83903)">
        <Path
          d="M31.6462 1.47168H4.33572C2.74802 1.47168 1.46094 2.75877 1.46094 4.34647V31.6569C1.46094 33.2445 2.74802 34.5317 4.33572 34.5317H31.6462C33.2339 34.5317 34.5209 33.2445 34.5209 31.6569V4.34647C34.5209 2.75877 33.2339 1.47168 31.6462 1.47168Z"
          stroke={color ? color : '#DBDFE3'}
          stroke-width="1.50261"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <Path
          d="M12.6016 14.0486C12.6011 13.0318 12.8882 12.0356 13.4296 11.1748C13.971 10.3142 14.7447 9.62405 15.6615 9.18413C16.5782 8.74423 17.6007 8.57247 18.6109 8.68864C19.6209 8.80479 20.5776 9.20417 21.3707 9.84069C22.1637 10.4772 22.7605 11.3249 23.0924 12.2861C23.4243 13.2472 23.4777 14.2826 23.2465 15.2727C23.0153 16.263 22.5088 17.1677 21.7856 17.8823C21.0623 18.5971 20.1517 19.0927 19.1589 19.3124C18.8331 19.3766 18.5394 19.551 18.3268 19.8061C18.1144 20.0613 17.9961 20.3818 17.9918 20.7138V22.3122"
          stroke={color ? color : '#DBDFE3'}
          stroke-width="1.50261"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <Path
          d="M17.9922 26.6249C17.7937 26.6249 17.6328 26.4641 17.6328 26.2656C17.6328 26.0671 17.7937 25.9062 17.9922 25.9062"
          stroke={color ? color : '#DBDFE3'}
          stroke-width="1.50261"
        />
        <Path
          d="M18 26.6249C18.1985 26.6249 18.3593 26.4641 18.3593 26.2656C18.3593 26.0671 18.1985 25.9062 18 25.9062"
          stroke={color ? color : '#DBDFE3'}
          stroke-width="1.50261"
        />
      </G>
    </Svg>
  );
}
