import React from 'react';
import {StyleSheet, View} from 'react-native';
import {MealPortion} from '~/components';

function AllPortion({
  vP = 0,
  tP = 1,
  vF = 0,
  tF = 1,
  vC = 0,
  tC = 1,
  onPP = () => {},
  onMP = () => {},
  onPF = () => {},
  onMF = () => {},
  onPC = () => {},
  onMC = () => {},
  editable = false,
  totalOff = false,
  showValue = true,
  singleV = false,
  showWarning = false,
  singleValue = false,
  emptyView = false,
  clickWarning = () => {},
  showCal = false,
}: {
  vP?: number;
  tP?: number;
  vF?: number;
  tF?: number;
  vC?: number;
  tC?: number;
  onPP?: () => void;
  onMP?: () => void;
  onPF?: () => void;
  onMF?: () => void;
  onPC?: () => void;
  onMC?: () => void;
  editable?: boolean;
  totalOff?: boolean;
  showValue?: boolean;
  singleV?: boolean;
  showWarning?: boolean;
  singleValue?: boolean;
  emptyView?: boolean;
  clickWarning?: () => void;
  showCal?: boolean;
}) {
  return (
    <View style={styles.main}>
      <MealPortion
        value={vP || 0}
        total={tP}
        editable={editable}
        onPClick={onPP}
        onMClick={onMP}
        totalOff={totalOff}
        showValue={showValue}
        singleV={singleV}
        showWarning={showWarning}
        singleValue={singleValue}
        emptyView={emptyView}
        clickWarning={clickWarning}
        showCal={showCal}
      />
      <MealPortion
        value={vF}
        total={tF}
        type={'fats'}
        editable={editable}
        onPClick={onPF}
        onMClick={onMF}
        totalOff={totalOff}
        showValue={showValue}
        singleV={singleV}
        showWarning={showWarning}
        singleValue={singleValue}
        emptyView={emptyView}
        clickWarning={clickWarning}
        showCal={showCal}
      />
      <MealPortion
        value={vC}
        total={tC}
        type={'carbs'}
        editable={editable}
        onPClick={onPC}
        onMClick={onMC}
        totalOff={totalOff}
        showValue={showValue}
        singleV={singleV}
        showWarning={showWarning}
        singleValue={singleValue}
        emptyView={emptyView}
        clickWarning={clickWarning}
        showCal={showCal}
      />
      {showCal && (
        <MealPortion
          value={Math.round(((vC + vP) * 4 + vF * 9) / 5) * 5}
          total={Math.round((tC + tP) * 4 + (tF * 9) / 5) * 5}
          type={'caleris'}
          editable={false}
          onPClick={() => {}}
          onMClick={() => {}}
          totalOff={totalOff}
          showValue={showValue}
          singleV={singleV}
          showWarning={false}
          singleValue={singleValue}
          emptyView={emptyView}
          clickWarning={() => {}}
          showCal={showCal}
        />
      )}
    </View>
  );
}

export default React.memo(AllPortion);

const styles = StyleSheet.create({
  main: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    // height: verticalScale(space_56),
    alignItems: 'center',
  },
});
