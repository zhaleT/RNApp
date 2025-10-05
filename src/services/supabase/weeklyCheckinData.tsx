import {Image} from 'react-native-compressor';
import Config from 'react-native-config';
import {supabase} from './createClient';
import {INSERT_DATA} from './getSetData';
import {table} from './tableName';
import * as Sentry from '@sentry/react-native';
import {txtErrorConnection} from '~/constants';
var RNFS = require('react-native-fs');

const resizer = async (path: string) => {
  return await Image.compress(path, {
    compressionMethod: 'auto',
    maxWidth: 512,
    maxHeight: 1024,
    quality: 0.5,
  });
};

export const UPLOAD_PHOTO = async (data: any, to: string, path: string) => {
  const res = await supabase.storage.from(to).upload(path, data);

  console.log(path, res);
  if (res.error && res.error?.message !== txtErrorConnection) {
    debugger;
    Sentry.captureException(new Error(res.error?.message || 'Unknown error'));
  }
  if (res.error?.message == 'Network request failed') {
    UPLOAD_PHOTO(data, to, path);
  }
  if (res.data?.path) {
    return res.data.path;
  }
  return false;
};

export const SUBMIT_WEEKLY_CHECKIN = async (input: any) => {
  var _data = {
    front_pic: input.front_pic,
    back_pic: input.back_pic,
    side_pic: input.side_pic,
    diet: input.diet,
    weight: input.weight,
    mens: input.mens,
    userId: input.userId,
    id: input.id,
    week: input.week,
    onboardingId: input.onboardingId,
    userMesocycleId: input.userMesocycleId,
    groupWeek: input.groupWeek,
  };
  if (!_data.userId) {
    return false;
  }

  const time = new Date().getTime();
  if (_data.front_pic && _data.back_pic && _data.side_pic) {
    let _fname = `${RNFS.DocumentDirectoryPath}/sculp/${_data.front_pic}`;

    let _bname = `${RNFS.DocumentDirectoryPath}/sculp/${_data.back_pic}`;

    let _sname = `${RNFS.DocumentDirectoryPath}/sculp/${_data.side_pic}`;

    let _fnameResized = await resizer(_fname);
    let _bnameResized = await resizer(_bname);
    let _snameResized = await resizer(_sname);

    console.log({_fnameResized, _bnameResized});

    // let frontpic_path = `${_data.userId}_${time}_${_data.front_pic}`;
    // let backpic_path = `${_data.userId}_${time}_${_data.back_pic}`;
    // let sidepic_path = `${_data.userId}_${time}_${_data.side_pic}`;

    //uploading side pic
    var sfd = new FormData();
    sfd.append('files', {
      uri: _snameResized,
      name: _data.side_pic,
      type: 'image/*',
    });

    const sres = await UPLOAD_PHOTO(
      sfd,
      Config.STORAGE_KEY || '',
      _data.side_pic,
    );
    if (!sres) {
      return false;
    }
    //end uploading side pic
    // _data.side_pic = sres;

    //uploading front pic
    var ffd = new FormData();
    ffd.append('files', {
      uri: _fnameResized,
      name: _data.front_pic,
      type: 'image/*',
    });

    const fres = await UPLOAD_PHOTO(
      ffd,
      Config.STORAGE_KEY || '',
      _data.front_pic,
    );
    if (!fres) {
      return false;
    }
    //end uploading front pic
    // _data.front_pic = fres;
    // uploading back pic
    var bfd = new FormData();
    bfd.append('files', {
      uri: _bnameResized,
      name: _data.back_pic,
      type: 'image/*',
    });
    const bres = await UPLOAD_PHOTO(
      bfd,
      Config.STORAGE_KEY || '',
      _data.back_pic,
    );
    if (!bres) {
      return false;
    }
    // _data.back_pic = bres;
  }
  const data = INSERT_DATA(table.weekly_checkin, _data);
  return !!data;
};

export const DOWNLOAD_PHOTO = async (path: string) => {
  const {data, error} = await supabase.storage
    .from('weekly-chekin')
    .createSignedUrl(path, 600);
  if (error && error?.message !== txtErrorConnection) {
    debugger;
    Sentry.captureException(new Error(error?.message || 'Unknown error'));
  }
  if (error?.message == 'Network request failed') {
    DOWNLOAD_PHOTO(path);
  }
  return data;
};
