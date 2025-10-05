import { useCallback, useEffect, useRef } from 'react';
import uuid from 'react-native-uuid';
import moment from 'moment';
import { monthNames } from '~/constants';
import NetInfo from '@react-native-community/netinfo';
import { syncAllData } from '~/services/sqllite/db';
import Sound from 'react-native-sound';

export const groupBy = (xs: any[], key: string | number) => {
  return xs.reduce(function (
    rv: { [x: string]: any[] },
    x: { [x: string]: string | number },
  ) {
    (rv[x[key]] = rv[x[key]] || []).push(x);
    return rv;
  },
  {});
};
export const delay = ms => new Promise(res => setTimeout(res, ms));
export const initializeSets = (
  count,
  idExercise,
  idUserMesocycle,
  userId,
  isFierstWeek = false,
) => {
  const nowDate = new Date().getTime();
  const sets = [];
  for (let i = 0; i < count; i++) {
    let ـsetHistory = {
      id: uuid.v4().toString(),
      endTime: isFierstWeek ? nowDate + i : null,
      startTime: isFierstWeek ? nowDate : null,
      weight: isFierstWeek ? 200 : null,
      reps: isFierstWeek ? 10 : null,
      isSelected: i === 0,
      notes: null,
      injuries: null,
      weightOffer: isFierstWeek ? 200 : null,
      repsOffer: isFierstWeek ? 10 : null,
      userMesocycleExercisesId: idExercise,
      isSaveDB: false,
      isDelete: false,
      index: i,
      userMesocycleId: idUserMesocycle,
      setType: 0,
      skip: false,
      userId: userId,
      steps: 0,
      baseWeight: isFierstWeek ? 200 : null,
      baseReps: isFierstWeek ? 10 : null,
    };
    sets.push(ـsetHistory);
  }
  return sets;
};
export const CustomDate = (day: number, date?: any) => {
  const currentDate = date ? new Date(date) : new Date();
  currentDate.setDate(currentDate.getDate() + day);
  return currentDate;
};
export const GetDatesArray = (startDate, stopDate, format, type, dateS) => {
  let dateArray = new Array();
  let currentDate = startDate;
  while (currentDate <= stopDate) {
    if (type == 'week') {
      const msDiff =
        currentDate.getTime() -
        (dateS != null ? new Date(dateS).getTime() : new Date().getTime()); //Future date - current date
      const dayDiff = Math.floor(msDiff / (1000 * 60 * 60 * 24) / 7);
      // const range = moment.range(new Date(), currentDate);
      dateArray.push(
        moment(new Date(currentDate)).format(format) +
          '(~' +
          dayDiff +
          ' weeks)',
      );
    } else {
      dateArray.push(moment(new Date(currentDate)).format(format));
    }
    currentDate = CustomDate(1, currentDate);
  }
  return dateArray;
};
export const GetDatesArrayPicker = (
  startDate,
  stopDate,
  format,
  type,
  dateS,
) => {
  const dateArray = GetDatesArray(startDate, stopDate, format, type, dateS);
  let newItems: { value: string; label: string }[] = [];
  dateArray.forEach(item => {
    newItems.push({
      value: item,
      label: item,
    });
  });
  return newItems;
};
export const DiffTime = (time1, time2) => {
  const timeSplit1 = time1?.split(' ');
  const timeSplit2 = time2?.split(' ');
  const hours1 = timeSplit1[0]?.split(':')[0];
  const minutes1 = timeSplit1[0]?.split(':')[1];
  const hours2 = timeSplit2[0]?.split(':')[0];
  const minutes2 = timeSplit2[0]?.split(':')[1];
  const hoursNumer1 =
    timeSplit1[1] == 'PM'
      ? (parseInt(hours1) + 12) * 60
      : parseInt(hours1) * 60;
  const hoursNumer2 =
    timeSplit2[1] == 'PM'
      ? (parseInt(hours2) + 12) * 60
      : parseInt(hours2) * 60;
  return hoursNumer2 + parseInt(minutes2) - (hoursNumer1 + parseInt(minutes1));
};
export const TimeToNumber = time => {
  const timeSplit = time.split(' ');
  const hours = timeSplit[0].split(':')[0];
  const minutes = timeSplit[0].split(':')[1];
  return (
    (timeSplit[1] == 'PM' && hours != '12'
      ? (parseInt(hours) + 12) * 60
      : parseInt(hours) * 60) + parseInt(minutes)
  );
};
export const enumerateDaysBetweenDates = (startDate, endDate) => {
  let date = [];
  let sD = moment(startDate);
  let eD = moment(endDate);
  while (sD <= eD) {
    const dd = moment(sD).format('ddd MMM DD, yyyy');
    date.push(dd);
    sD = moment(sD).add(1, 'days');
  }
  return date;
};
export const formatDate3 = date => {
  const mS = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ];
  const arrDate = date?.split(',');
  const month = mS.findIndex(p => p == arrDate[0].split(' ')[1]) + 1;
  return (
    arrDate[1].split(' ').join('') +
    '-' +
    (month.toString().length == 1 ? '0' + month : month) +
    '-' +
    arrDate[0].split(' ')[2]
  );
};
export const groupByKey = (list, key) =>
  list.reduce(
    (hash, obj) => ({
      ...hash,
      [obj[key]]: (hash[obj[key]] || []).concat(obj),
    }),
    {},
  );
export const uniqByDay = (array: any[]) => {
  let data: any[] = [];
  array?.forEach(item => {
    if (item.day == '' || item.day == null) data = [...data, item];
    else if (!data.find(p => p.day == item.day)) data = [...data, item];
  });
  return data;
};
export const Sets = (group: string) => {
  if (group === 'Bicep' || group === 'Shoulders' || group === 'Forearms') {
    return 3;
  } else if (group === 'Hamstrings') {
    return 1;
  } else {
    return 2;
  }
};
export const fromatDateMonth = date => {
  const arrDate = date.split(' ');
  const month = monthNames.findIndex(p => p.includes(arrDate[0])) + 1;
  return (
    arrDate[1] + '-' + (month.toString().length == 1 ? '0' + month : month)
  );
};
export const roundToFive = x => {
  return 5 * Math.round(x / 5);
};
export const reoundNumber = (num: any) => {
  return num.toFixed(2).split('.')[1] == '00'
    ? num.toFixed(2).split('.')[0]
    : num.toFixed(2).split('.')[1].split('')[1] == '0'
    ? num.toFixed(2).split('.')[0] +
      '.' +
      num.toFixed(2).split('.')[1].split('')[0]
    : num.toFixed(2);
};
export const convertTime12to24 = time12h => {
  const [time, modifier] = time12h?.split(' ');
  let [hours, minutes] = time?.split(':');
  if (hours === '12' && modifier === 'PM') {
    hours = '00';
  }
  if (modifier === 'PM') {
    hours = parseInt(hours, 10) + 12;
  }
  return `${hours}:${minutes}:00`;
};
export const convertTime24to12 = date => {
  var hours = date.getHours();
  var minutes = date.getMinutes();
  var ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12;
  hours = hours ? hours : 12; // the hour '0' should be '12'
  minutes = minutes < 10 ? '0' + minutes : minutes;
  var strTime = hours + ':' + minutes + ' ' + ampm;
  return strTime;
};
export const getCustomDates = (dayArray, timeString, endTime) => {
  const daysMap = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wen: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };

  const timeParts = timeString.split(':');
  const hours = parseInt(timeParts[0]);
  const minutes = parseInt(timeParts[1].split(' ')[0]);
  const ampm = timeParts[1].split(' ')[1];
  let milliseconds = 0;
  if (ampm === 'AM') {
    milliseconds = (hours % 12) * 60 * 60 * 1000 + minutes * 60 * 1000;
  } else {
    milliseconds = ((hours % 12) + 12) * 60 * 60 * 1000 + minutes * 60 * 1000;
  }

  const currentDate = new Date();
  const customDates = [];

  dayArray?.forEach((day, index) => {
    const targetDay = daysMap[day];
    let date = new Date(currentDate);
    let index2 = index;
    while (index2 == index) {
      const date1 = date;
      date1.setDate(date1.getDate() + ((targetDay + 7 - date1.getDay()) % 7));
      date1.setHours(0, 0, 0, 0);
      date1.setMilliseconds(milliseconds);
      if (date1.getTime() < new Date(endTime).getTime()) {
        customDates.push(date1.getTime());
        date.setDate(date.getDate() + 7);
      } else index2++;
    }
  });

  return customDates;
};
export const calculationRIR = (weekReload, startWeek) => {
  if (weekReload == '4') {
    if (startWeek == 1) return '2';
    if (startWeek == 2) return '1';
    if (startWeek == 3) return '0';
    if (startWeek == 4) return '8';
  }
  if (weekReload == '5') {
    if (startWeek == 1) return '3';
    if (startWeek == 2) return '2';
    if (startWeek == 3) return '1';
    if (startWeek == 4) return '0';
    if (startWeek == 5) return '8';
  }
  if (weekReload == '6') {
    if (startWeek == 1) return '3';
    if (startWeek == 2) return '2';
    if (startWeek == 3) return '2';
    if (startWeek == 4) return '1';
    if (startWeek == 5) return '0';
    if (startWeek == 6) return '8';
  }
  if (weekReload == '7') {
    if (startWeek == 1) return '3';
    if (startWeek == 2) return '3';
    if (startWeek == 3) return '2';
    if (startWeek == 4) return '2';
    if (startWeek == 5) return '1';
    if (startWeek == 6) return '0';
    if (startWeek == 7) return '8';
  }
  if (weekReload == '8') {
    if (startWeek == 1) return '3';
    if (startWeek == 2) return '3';
    if (startWeek == 3) return '2';
    if (startWeek == 4) return '2';
    if (startWeek == 5) return '1';
    if (startWeek == 6) return '1';
    if (startWeek == 7) return '0';
    if (startWeek == 8) return '8';
  }
  return '0';
};
export const groupByDate = data => {
  return data.reduce((acc, item) => {
    // Extract the date part from created_at
    const date = moment(item.created_at).format('MMM/DD/’YY');
    // Find if the date already exists in the accumulator
    const existingEntry = acc.find(entry => entry.date === date);

    if (existingEntry) {
      // If the date exists, push the item to the existing data array
      existingEntry.data.push(item);
    } else {
      // If the date doesn't exist, create a new entry
      acc.push({
        date: date,
        data: [item],
      });
    }
    return acc;
  }, []);
};
export const checkInternetAndSync = () => {
  NetInfo.fetch().then(state => {
    if (state.isConnected) {
      console.log('data is syncing');
      syncAllData();
    }
  });
};
export const getDaysBetweenDates = (date1, date2) => {
  const d1 = new Date(date1);
  const d2 = new Date(date2);

  // Get the time difference in milliseconds
  const timeDifference = Math.abs(d2 - d1);

  // Convert milliseconds to days
  return Math.round(timeDifference / (1000 * 60 * 60 * 24));
};
export const compareTodayDate = dateString => {
  const targetDate = moment(dateString, 'ddd MMM DD, YYYY');
  const today = moment().startOf('day');
  return targetDate.isAfter(today);
};
export const currentDate = () => {
  // Date object
  const date = new Date();

  const currentDay = String(date.getDate()).padStart(2, '0');
  const currentMonth = String(date.getMonth() + 1).padStart(2, '0');
  const currentYear = date.getFullYear();
  return `${currentYear}-${currentMonth}-${currentDay}`;
};
export const timeToMinutes = time => {
  const [hour, minute] = time.split(/[:\s]/).map(Number);
  const isPM = time.includes('PM');
  return (isPM ? (hour % 12) + 12 : hour % 12) * 60 + minute;
};
export const checkForOverlap = schedules => {
  const daysOfWeek = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  for (const day of daysOfWeek) {
    const times = [];

    schedules.forEach(schedule => {
      if (schedule.selectDays.includes(day) && !schedule.isDelete) {
        let startMinutes = timeToMinutes(schedule.timeStart);
        let endMinutes = timeToMinutes(schedule.timeEnd);

        // Adjust end time if it is less than start time, indicating it crosses midnight
        if (endMinutes <= startMinutes) {
          endMinutes += 24 * 60; // Add 24 hours in minutes
        }

        times.push({ start: startMinutes, end: endMinutes });
      }
    });

    // Sort times by start time
    times.sort((a, b) => a.start - b.start);

    // Check for overlap
    for (let i = 1; i < times.length; i++) {
      if (times[i].start < times[i - 1].end) {
        return true; // Overlap found
      }
    }
  }

  return false; // No overlap for any day
};
export const findItemWithMaxDuration = schedules => {
  let maxDuration = 0;
  let maxDurationItem = null;

  schedules.forEach(schedule => {
    if (!schedule.isDelete) {
      let startMinutes = timeToMinutes(schedule.timeStart);
      let endMinutes = timeToMinutes(schedule.timeEnd);

      // Adjust end time if it is less than start time, indicating it crosses midnight
      if (endMinutes <= startMinutes) {
        endMinutes += 24 * 60; // Add 24 hours in minutes
      }

      const duration = endMinutes - startMinutes;
      if (duration > maxDuration) {
        maxDuration = duration;
        maxDurationItem = schedule;
      }
    }
  });

  return maxDurationItem;
};
export const capitalizeExerciseName = exerciseName => {
  return exerciseName
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};
export function useDebounce<T extends (...args: any[]) => any>(
  callback: T,
  delay: number,
) {
  const timeoutRef = useRef<NodeJS.Timeout>();

  return useCallback(
    (...args: Parameters<T>) => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = setTimeout(() => {
        callback(...args);
      }, delay);
    },
    [callback, delay],
  );
}
export const BeepButton = () => {
  return new Promise(resolve => {
    Sound.setCategory('Playback');
    const beep = new Sound('beep.mp3', error => {
      if (error) {
        console.log('error loading sound:', error);
        resolve(false);
        return;
      }

      beep.setVolume(0.5);
      beep.play(success => {
        if (!success) {
          console.log('error playing sound');
        }
        beep.release();
        resolve(true);
      });
    });
  });
};
export const itemSorenessDEsc = (group: string) => [
  {
    title: 'Never got Sore',
    desc: `I never got sore at all in my ${group} last time I trained them, and I could have trained them hard the next day! I'm ready to smash!.`,
  },
  {
    title: 'Healed a while ago',
    desc: `I got a tiny bit sore in my ${group} last time, but healed way before this session. I feel strong!`,
  },
  {
    title: 'Healed just on time',
    desc: 'I recovered just on time for this session and my target muscles feel good.',
  },
  {
    title: "I'm still sore!",
    desc: `I'm still sore, fatigued, or weak in my ${group} from the last time it trained it.`,
  },
];
export const itemPumpDEsc = (group: string) => [
  {
    title: 'Low pump',
    desc: `My ${group} felt about as swollen as they usually are, and if I didn't know any better, I would not have been able to tell that I just trained on pump alone.`,
  },
  {
    title: 'Good pump',
    desc: `My ${group} were definitely tighter and more swollen than had I not trained. Definitely a pump, but nothing super skin-splitting.`,
  },
  {
    title: 'Intense pump',
    desc: `My ${group} pump was unreal. It felt like my ${group} were going to burst through the skin, felt super tight even with no flexing, and I'm aware of the pump even just sitting down or moving almost any other limbs.`,
  },
];
export const useThrottleFunction = (callback, delay) => {
  const lastRan = useRef(Date.now());
  const timeoutRef = useRef(null);
  const savedCallback = useRef(callback);

  // بروزرسانی تابع callback در هر بار رندر
  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return useCallback(
    (...args) => {
      const now = Date.now();
      const timeSinceLastRun = now - lastRan.current;

      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      if (timeSinceLastRun >= delay) {
        lastRan.current = now;
        savedCallback.current(...args);
      } else {
        timeoutRef.current = setTimeout(() => {
          lastRan.current = Date.now();
          savedCallback.current(...args);
        }, delay - timeSinceLastRun);
      }
    },
    [delay],
  );
};
