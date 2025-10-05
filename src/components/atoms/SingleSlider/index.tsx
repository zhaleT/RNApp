import React from 'react';
import {StyleSheet, View} from 'react-native';
import MultiSlider from '@ptomasroos/react-native-multi-slider';
import {Colors} from '~/style';
import {scale, verticalScale} from '~/utils/styles';
import {space_12, space_20, space_4, space_40, space_8} from '~/constants';

function SingleSlider({
  setChangeV,
  sliderOneValue = 0,
  min = 5,
  max = 500,
  step = 5,
  sliderLength = 325,
  sliderOneValuesChangeF,
  marginLeft = 0,
}: {
  setChangeV: (value1: any) => void;
  sliderOneValue: any;
  min?: any;
  max?: any;
  step?: any;
  sliderLength?: number;
  sliderOneValuesChangeF?: () => void;
  marginLeft?: number;
}) {
  return (
    <View>
      <View style={[styles.main, {marginLeft: scale(marginLeft)}]}>
        <View style={styles.circle}></View>
        <View style={{zIndex: 10}}>
          <MultiSlider
            allowOverlap={true}
            showStepMarkers={true}
            values={sliderOneValue}
            sliderLength={scale(sliderLength)}
            onValuesChange={values => setChangeV(values)}
            onValuesChangeFinish={sliderOneValuesChangeF}
            min={min}
            max={max}
            step={step}
            snapped
            minMarkerOverlapDistance={40}
            trackStyle={{
              backgroundColor: Colors.GRAY_500,
              height: verticalScale(space_4),
            }}
            markerOffsetY={3}
            selectedStyle={{backgroundColor: Colors.GREEN_100}}
            customMarker={() => {
              return (
                <View style={styles.marker}>
                  <View style={styles.insidemarker}></View>
                </View>
              );
            }}
          />
        </View>
        <View
          style={[styles.circle, {backgroundColor: Colors.GRAY_500}]}></View>
      </View>
    </View>
  );
}

export default React.memo(SingleSlider);

const styles = StyleSheet.create({
  main: {
    width: '100%',
    height: verticalScale(space_40),
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: verticalScale(space_12),
    flexDirection: 'row',
    marginBottom: verticalScale(space_8),
  },
  marker: {
    width: space_20,
    height: space_20,
    backgroundColor: Colors.GREEN_100,
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  insidemarker: {
    width: 6,
    height: 6,
    backgroundColor: Colors.WHITE,
    borderRadius: 100,
  },
  circle: {
    zIndex: 0,
    width: scale(space_8),
    height: verticalScale(space_8),
    backgroundColor: Colors.GREEN_100,
    borderRadius: 100,
  },
});
