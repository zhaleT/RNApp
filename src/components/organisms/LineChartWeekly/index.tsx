import {Dimensions, processColor} from 'react-native';
import React, {memo, useMemo} from 'react';
import {LineChart} from 'react-native-charts-wrapper';
import {Colors} from '~/style';

interface Props {
  dataWeeklyItems: {y: string; x: string}[];
  weight: number | null;
  targetWeight: string | null;
}
const LineChartWeekly: React.FC<Props> = memo(props => {
  const screenWidth = useMemo(() => {
    return Dimensions.get('window').width;
  }, []);
  return (
    <LineChart
      style={{width: screenWidth - 40, height: 250}}
      data={{
        dataSets: [
          {
            values: props.dataWeeklyItems.map((item, index) => ({
              x: index,
              y: item.y,
            })),
            config: {
              lineWidth: 2,
              drawCircles: true,
              circleColor: processColor(Colors.GRAY_400), // Ensure processColor is used for color processing
              drawValues: false, // Set to false to disable showing values (titles) on points
              colors: [processColor(Colors.GRAY_500)],
              circleRadius: 5, // Optional: Adjust the circle radius if needed
            },
          },
          {
            values: [
              {x: 0, y: Math.floor(Number(props.weight))},
              {
                x: props.dataWeeklyItems.length - 1,
                y: Math.floor(Number(props.targetWeight)),
              },
            ],
            label: '', // Optional: Provide a label to the dataset (can be any string)

            config: {
              lineWidth: 2,
              drawCircles: false,
              circleColor: processColor(Colors.GREEN_600), // Ensure processColor is used for color processing
              drawValues: false, // Set to false to disable showing values (titles) on points
              colors: [processColor(Colors.GREEN_600)],
              circleRadius: 5, // Optional: Adjust the circle radius if needed
              drawFilled: false,
              dashedLine: {
                lineLength: 2, // Length of the dash
                spaceLength: 3, // Length of the space between dashes
                phase: 0, // Offset of the pattern
              },
            },
          },
        ],
      }}
      chartDescription={{text: ''}} // Empty string to hide chart description
      marker={{
        enabled: false,
      }}
      xAxis={{
        valueFormatter: props.dataWeeklyItems.map(
          item => item.x.split(' ')[0].slice(0, 3) + ' ' + item.x.split(' ')[1],
        ), // Use the original x-values (dates) as labels
        position: 'BOTTOM', // Set the position of the X-axis
        granularityEnabled: true,
        granularity: 1,
        drawGridLines: false,
        textColor: processColor(Colors.GRAY_100), // Set the color of xAxis labels
        textSize: 10,
        labelCount: 5,
      }}
      yAxis={{
        left: {
          axisMaximum: Math.floor(Number(props.weight)), // Adjust according to your data range
          axisMinimum: Math.floor(Number(props.targetWeight)), // Adjust according to your data range
          granularityEnabled: true,
          textColor: processColor(Colors.GRAY_100), // Set the color of xAxis labels
          textSize: 10,
        },
        right: {
          enabled: false,
        },
      }}
      drawGridBackground={false}
      drawBorders={true}
      borderColor={processColor('#000000')} // Example border color
      borderWidth={1}
      legend={{
        enabled: false, // Disable the legend to hide color labels
      }}
      viewPortOffsets={{
        left: 30,
        top: 20,
        right: 20,
        bottom: 20,
      }} // Custom offsets
    />
  );
});
export default LineChartWeekly;
