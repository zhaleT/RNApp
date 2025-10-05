import React from 'react';
import {View, TouchableWithoutFeedback} from 'react-native';
import {Colors} from '~/style';
import {Gstyles} from '~/style/Gstyles';

export default function ContainerModalMain(props: {
  children: any;
  backgroundColor?: string;
}) {
  return (
    <TouchableWithoutFeedback>
      <View style={Gstyles.shadowL2T1}>
        <View
          style={[
            {
              backgroundColor: props.backgroundColor
                ? props.backgroundColor
                : Colors.WHITE,
            },
            Gstyles.shadowL1T1,
          ]}>
          {props.children}
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
}
