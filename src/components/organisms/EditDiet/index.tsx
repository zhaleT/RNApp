import {StyleSheet, View} from 'react-native';
import React, {memo} from 'react';
import {Colors} from '~/style';
import {Gstyles} from '~/style/Gstyles';
import {
  GenericCard,
  CustomButton,
  ModalMain,
  ContainerModalMain,
} from '~/components';
import {scale, verticalScale} from '~/utils/styles';
import {PencilSvg, CheckMSetSvg} from '~/assets/icons';
import {space_12, space_24, space_4} from '~/constants';

interface Props {
  show: boolean;
  item: any;
  onPressEdit: any;
  onPressCombo: any;
  close: any;
}
const EditDiet: React.FC<Props> = memo(props => {
  return (
    <ModalMain
      show={props.show}
      backgroundClick={props.close}
      children2={
        <View style={[styles.mainChild2]}>
          <ContainerModalMain>
            <View style={styles.content}>
              <CustomButton
                type="small-tertiary"
                text="Edit Meal"
                onPress={() => props.onPressEdit()}
                textStyle={[Gstyles.txt_13_Gray_100]}
                buttonStyle={{
                  justifyContent: 'flex-start',
                }}
              />
              <PencilSvg color={true} />
            </View>
            <View style={[styles.content]}>
              <CustomButton
                type="small-tertiary"
                text="Save Combo"
                onPress={() => props.onPressCombo()}
                textStyle={[Gstyles.txt_13_Gray_100]}
                buttonStyle={{
                  justifyContent: 'flex-start',
                }}
              />

              <View style={{top: verticalScale(2)}}>
                <CheckMSetSvg color={true} />
              </View>
            </View>
          </ContainerModalMain>
        </View>
      }>
      <GenericCard
        vP={props.item?.protein || 0}
        tP={props.item?.proteinT}
        vF={props.item?.fat || 0}
        tF={props.item?.fatT}
        vC={props.item?.carbs || 0}
        tC={props.item?.carbsT}
        food={props.item?.food}
        header={`Meal ${props.item?.index}`}
        showWarning={true}
        showFood={false}
        background={Colors.WHITE}
        marginTop={0}
        txt={props.item?.time}
        showCal={true}
      />
    </ModalMain>
  );
});
export default EditDiet;
const styles = StyleSheet.create({
  mainChild2: {
    alignItems: 'flex-end',
    justifyContent: 'center',
    paddingVertical: verticalScale(space_12),
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: scale(space_12),
    height: verticalScale(space_24),
    marginVertical: verticalScale(space_4),
  },
});
