import React, {useState} from 'react';
import {GenericCard} from '~/components';

function EditGenericCard({
  header = '',
  vP = 0,
  tP = 1,
  vF = 0,
  tF = 1,
  vC = 0,
  tC = 1,
  changeP = () => {},
  changeF = () => {},
  changeC = () => {},
  time = '',
  activeItem = false,
}: {
  header?: string;
  vP?: number;
  tP?: number;
  vF?: number;
  tF?: number;
  vC?: number;
  tC?: number;
  changeP?: (value1: number, value2: number) => void;
  changeF?: (value1: number, value2: number) => void;
  changeC?: (value1: number, value2: number) => void;
  time?: string;
  activeItem?: boolean;
}) {
  const [vPS, setVPS] = useState(vP);
  const [vFS, setVFS] = useState(vF);
  const [vCS, setVCS] = useState(vC);
  const handleValue = (type: number, plus: boolean) => {
    let value = type === 1 ? vPS : type === 2 ? vFS : vCS;
    let compareTotal: number = type === 1 ? tP : type === 2 ? tF : tC;
    if (plus) {
      if (value + 5 < compareTotal) {
        value = value + 5;
      } else {
        value = compareTotal;
      }
    } else {
      if (value - 5 < compareTotal && value - 5 > 0) {
        value = value - 5;
      } else {
        value = 0;
      }
    }
    if (type === 1) {
      setVPS(value);
      changeP(value, 4655);
    } else if (type === 2) {
      setVFS(value);
      changeF(value, 4655);
    } else {
      setVCS(value);
      changeC(value, 4655);
    }
  };

  return (
    <GenericCard
      header={header}
      vP={vPS}
      tP={tP}
      vF={vFS}
      tF={tF}
      vC={vCS}
      tC={tC}
      onPP={() => handleValue(1, true)}
      onMP={() => handleValue(1, false)}
      onPF={() => handleValue(2, true)}
      onMF={() => handleValue(2, false)}
      onPC={() => handleValue(3, true)}
      onMC={() => handleValue(3, false)}
      editable={true}
      txt={time}
      activeItem={activeItem}
      showCal={false}
    />
  );
}

export default React.memo(EditGenericCard);
