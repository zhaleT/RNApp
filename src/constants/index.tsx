import * as yup from 'yup';
import {Scopes} from 'react-native-google-fit';
import {scale, verticalScale} from '~/utils/styles';

export const style_1 = 1;
export const style_2 = 2;
export const style_3 = 3; //small

export const heightSize = verticalScale(120);
export const headerSize = verticalScale(110);

export const space_4 = 4;
export const space_8 = 8;
export const space_12 = 12;
export const space_16 = 16;
export const space_20 = 20;
export const space_24 = 24;
export const space_28 = 28;
export const space_32 = 32;
export const space_36 = 36;
export const space_40 = 40;
export const space_44 = 44;
export const space_48 = 48;
export const space_52 = 52;
export const space_56 = 56;
export const space_60 = 60;
export const space_64 = 64;
export const space_68 = 68;
export const space_72 = 72;
export const space_76 = 76;
export const space_80 = 80;

//sizeBtn
export const Small = 1;
export const Medium = 2;
export const Larg = 3;

export const txtErrorConnection = 'TypeError: Network request failed';
export const txtErrorConnection2 = 'TypeError: Network request timed out';

//image
export const Sculp_bg = require('~/assets/images/navbar-icon.webp');
export const LoginImg = require('~/assets/images/login.webp');
export const backOverlay = require('~/assets/images/back-double-bi.webp');
export const frontOverlay = require('~/assets/images/front-double-bi.webp');
export const sideOverlay = require('~/assets/images/side-double-bi.webp');
export const background = require('~/assets/images/sculp-background-min.webp');
export const cardioEmp = require('~/assets/images/cardioEmp.webp');
export const historyEmp = require('~/assets/images/historyEmp.webp');
export const weeklyEmp = require('~/assets/images/weeklyEmp.webp');
export const bodyFatManPercentage1 = require('~/assets/images/Body-Fat-Man-percentage1.webp');
export const bodyFatManPercentage2 = require('~/assets/images/Body-Fat-Man-percentage2.webp');
export const bodyFatManPercentage3 = require('~/assets/images/Body-Fat-Man-percentage3.webp');
export const bodyFatManPercentage4 = require('~/assets/images/Body-Fat-Man-percentage4.webp');
export const bodyFatFemalePercentage1 = require('~/assets/images/Body-Fat-Female-percentage1.webp');
export const bodyFatFemalePercentage2 = require('~/assets/images/Body-Fat-Female-percentage2.webp');
export const bodyFatFemalePercentage3 = require('~/assets/images/Body-Fat-Female-percentage3.webp');
export const bodyFatFemalePercentage4 = require('~/assets/images/Body-Fat-Female-percentage4.webp');
export const sculpLogin = require('~/assets/images/sculp_login.webp');

//Regex
export const RegexPass =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{8,})/;
export const RegexDigit = /^['0-9]+$/;
export const RegexPassTxt = ` Minimum 8 charachters\n Contains at least one number\n Contains at least one lowercase letter\n Contains at least one uppercase letter`;
export const RegexDigitT = 'Must be only digits';
export const timeSelectMonk = [
  '',
  'Fasted-morning',
  'Post-workout',
  'Before-bed',
  'Other',
];
export const categoryDiet = [
  'All',
  'Favourites',
  'Sculp Protein',
  'Sculp Carbs',
  'Sculp Fats',
  'Common',
  'Packages',
  'Custom',
  'Restaurant',
  'UPC',
];
export const all = 0;
export const favCat = 1;
export const sculpPCat = 2;
export const sculpCCat = 3;
export const sculpFCat = 4;
export const commonCat = 5;
export const packageCat = 6;
export const customCat = 7;
export const restCat = 8;

export const schemaSet = yup.object().shape({
  reps: yup
    .string()
    .matches(/^\d+(\.\d)?\d*$/, 'Must be only digits and less than 99')
    .min(1)
    .required()
    .nullable(),
  weight: yup
    .string()
    .matches(/^\d+(\.\d)?\d*$/, 'Must be only digits')
    .min(1)
    .required()
    .nullable(),
  injuries: yup.string().nullable(),
  notes: yup.string().nullable(),
});
export const scopesGoogleFit = {
  scopes: [
    Scopes.FITNESS_ACTIVITY_READ,
    Scopes.FITNESS_ACTIVITY_WRITE,
    Scopes.FITNESS_LOCATION_READ,
    Scopes.FITNESS_BODY_READ,
    Scopes.FITNESS_BODY_WRITE,
    Scopes.FITNESS_NUTRITION_READ,
    Scopes.FITNESS_BLOOD_PRESSURE_READ,
    Scopes.FITNESS_BLOOD_GLUCOSE_READ,
    Scopes.FITNESS_OXYGEN_SATURATION_READ,
    Scopes.FITNESS_BODY_TEMPERATURE_READ,
    Scopes.FITNESS_REPRODUCTIVE_HEALTH_READ,
    Scopes.FITNESS_SLEEP_READ,
    Scopes.FITNESS_HEART_RATE_READ,
  ],
};
export const itemWeightOnboardingDietLB = [
  '+2',
  '+3',
  '+4',
  '+5',
  '+6',
  '+7',
  '+8',
  '+9',
  '+10',
  '+11',
  '+12',
  '+13',
  '+14',
  '+15',
  '+16',
];
export const itemWeightOnboardingDietKG = [
  '+1',
  '+1.5',
  '+2',
  '+2.5',
  '+3',
  '+3.5',
  '+4',
  '+4.5',
  '+5',
  '+5.5',
  '+6',
  '+6.5',
  '+7',
  '+7.5',
];
export const itemActivity = [
  {
    value: '500 Steps',
    label: '500 Steps',
  },
  {
    value: '1K Steps',
    label: '1K Steps',
  },
  {
    value: '1.5K Steps',
    label: '1.5K Steps',
  },
  {
    value: '2K Steps',
    label: '2K Steps',
  },
  {
    value: '2.5K Steps',
    label: '2.5K Steps',
  },
  {
    value: '3K Steps',
    label: '3K Steps',
  },
  {
    value: '3.5K Steps',
    label: '3.5K Steps',
  },
  {
    value: '4K Steps',
    label: '4K Steps',
  },
  {
    value: '4.5K Steps',
    label: '4.5K Steps',
  },
  {
    value: '5K Steps',
    label: '5K Steps',
  },
  {
    value: '5.5K Steps',
    label: '5.5K Steps',
  },
  {
    value: '6K Steps',
    label: '6K Steps',
  },
  {
    value: '6.5K Steps',
    label: '6.5K Steps',
  },
  {
    value: '7K Steps',
    label: '7K Steps',
  },
  {
    value: '7.5K Steps',
    label: '7.5K Steps',
  },
  {
    value: '8K Steps',
    label: '8K Steps',
  },
  {
    value: '8.5K Steps',
    label: '8.5K Steps',
  },
  {
    value: '9K Steps',
    label: '9K Steps',
  },
  {
    value: '9.5K Steps',
    label: '9.5K Steps',
  },
  {
    value: '10K Steps',
    label: '10K Steps',
  },
  {
    value: '10.5K Steps',
    label: '10.5K Steps',
  },
  {
    value: '11K Steps',
    label: '11K Steps',
  },
  {
    value: '11.5K Steps',
    label: '11.5K Steps',
  },
  {
    value: '12K Steps',
    label: '12K Steps',
  },
  {
    value: '12.5K Steps',
    label: '12.5K Steps',
  },
  {
    value: '13K Steps',
    label: '13K Steps',
  },
  {
    value: '13.5K Steps',
    label: '13.5K Steps',
  },
  {
    value: '14K Steps',
    label: '14K Steps',
  },
  {
    value: '14.5K Steps',
    label: '14.5K Steps',
  },
  {
    value: '15K Steps',
    label: '15K Steps',
  },
  {
    value: '15.5K Steps',
    label: '15.5K Steps',
  },
  {
    value: '16K Steps',
    label: '16K Steps',
  },
  {
    value: '16.5K Steps',
    label: '16.5K Steps',
  },
  {
    value: '17K Steps',
    label: '17K Steps',
  },
  {
    value: '17.5K Steps',
    label: '17.5K Steps',
  },
  {
    value: '18K Steps',
    label: '18K Steps',
  },
  {
    value: '18.5K Steps',
    label: '18.5K Steps',
  },
  {
    value: '19K Steps',
    label: '19K Steps',
  },
  {
    value: '19.5K Steps',
    label: '19.5K Steps',
  },
  {
    value: '20K Steps',
    label: '20K Steps',
  },
  {
    value: '20.5K Steps',
    label: '20.5K Steps',
  },
  {
    value: '21K Steps',
    label: '21K Steps',
  },
  {
    value: '21.5K Steps',
    label: '21.5K Steps',
  },
  {
    value: '+ Steps',
    label: '+ Steps',
  },
];
export const missedMeals = ['At Macros', 'Under macros', 'Over macros'];
export const daysMasocycle = [
  {value: '0', label: 'No Label'},
  {value: '1', label: 'Monday'},
  {value: '2', label: 'Tuesday'},
  {value: '3', label: 'Wednesday'},
  {value: '4', label: 'Thursday'},
  {value: '5', label: 'Friday'},
  {value: '6', label: 'Saturday'},
  {value: '7', label: 'Sunday'},
];
export const groupMasocycle = [
  {value: '1', label: 'Chest'},
  {value: '2', label: 'Shoulders'},
  {value: '3', label: 'Calves'},
  {value: '4', label: 'Quads'},
  {value: '5', label: 'Traps'},
  {value: '6', label: 'Triceps'},
  {value: '7', label: 'Glutes'},
  {value: '8', label: 'Forearms'},
  {value: '9', label: 'Bicep'},
  {value: '10', label: 'Hamstrings'},
  {value: '11', label: 'Abs'},
  {value: '12', label: 'Back'},
];
export const exerciseTypeDropdown = [
  {value: '1', label: 'Barbell'},
  {value: '2', label: 'Cable'},
  {value: '3', label: 'Machine'},
  {value: '4', label: 'Bodyweight loadable'},
  {value: '5', label: 'Bodyweight'},
  {value: '6', label: 'Dumbbell'},
  {value: '7', label: 'Freemotion'},
  {value: '8', label: 'Machine assistance'},
  {value: '9', label: 'Smith Machine'},
];
export const itemJointPain = [
  {value: 0, lable: 'None'},
  {value: 0, lable: 'Slight\ndiscomfort'},
  {value: 0, lable: 'Noticeable\npain'},
  {value: 0, lable: 'Severe\npain'},
];
export const itemJointPainDEsc = [
  {title: 'None', desc: 'My joints felt great, no problems.'},
  {
    title: 'Slight discomfort',
    desc: 'My joints felt ok, but i can definitely feel them being loaded.',
  },
  {
    title: 'Noticeable pain',
    desc: 'My joints are taking a bit of a beating, They definitely don’t love this exercise right now!',
  },
  {title: 'Severe pain', desc: 'My joints hurt BAD, something is up.'},
];
export const itemSoreness = [
  {value: 1, lable: 'Never got\nSore'},
  {value: 1, lable: 'Healed a\nwhile ago'},
  {value: 0, lable: 'Healed just\non time'},
  {value: -1, lable: "I'm still\nsore!"},
];

export const itemPump = [
  {value: 1, lable: 'Low pump'},
  {value: 0, lable: 'Good\npump'},
  {value: 0, lable: 'Intense\npump'},
];

export const itemWorkload = [
  {value: 0, lable: 'Easy'},
  {value: 0, lable: 'Manageable'},
  {value: 0, lable: 'Challenging'},
  {value: 0, lable: 'Overwhelming'},
];
export const itemWorkloadDEsc = [
  {
    title: 'Easy',
    desc: 'It felt like barely any work. I can do more and i have the time to do more.',
  },
  {
    title: 'Manageable',
    desc: 'It was a bit on the easy side, but it did hit the spot. I have the time to do more if needed, but only if that will get me better gains.',
  },
  {
    title: 'Challenging',
    desc: 'It was quite a bit of work, and though i can do more, I’d prefer no more sets next time unless absolutely necessary.',
  },
  {
    title: 'Overwhelming',
    desc: 'It was a ton of work, and i don’t think i can do any more sets than this next time.',
  },
];
export const months = [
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
export const monthNames = [
  {
    value: 'January',
    label: 'January',
  },
  {
    value: 'February',
    label: 'February',
  },
  {
    value: 'March',
    label: 'March',
  },
  {
    value: 'April',
    label: 'April',
  },
  {
    value: 'May',
    label: 'May',
  },
  {
    value: 'June',
    label: 'June',
  },
  {
    value: 'July',
    label: 'July',
  },
  {
    value: 'August',
    label: 'August',
  },
  {
    value: 'September',
    label: 'September',
  },
  {
    value: 'October',
    label: 'October',
  },
  {
    value: 'November',
    label: 'November',
  },
  {
    value: 'December',
    label: 'December',
  },
];
export const exerciseType = [
  {
    value: 2,
    lable: 'Barbell',
    equipmentId: 2,
  },
  {
    value: 3,
    lable: 'Cable',
    equipmentId: 23,
  },
  {
    value: 5,
    lable: 'Machine',
    equipmentId: 38,
  },
  {
    value: 9,
    lable: 'Bodyweight loadable',
    equipmentId: 66,
  },
  {
    value: 8,
    lable: 'Bodyweight',
    equipmentId: 15,
  },
  {
    value: 1,
    lable: 'Dumbbell',
    equipmentId: 1,
  },
  {
    value: 4,
    lable: 'Freemotion',
    equipmentId: 41,
  },
  {
    value: 6,
    lable: 'Machine assistance',
    equipmentId: 43,
  },
  {
    value: 7,
    lable: 'Smith Machine',
    equipmentId: 42,
  },
];
export const daysMasocycleBrevity = [
  {value: '1', label: 'Mon'},
  {value: '2', label: 'Tue'},
  {value: '3', label: 'Wed'},
  {value: '4', label: 'Thu'},
  {value: '5', label: 'Fri'},
  {value: '6', label: 'Sat'},
  {value: '7', label: 'Sun'},
];
export const emphasisItems = [
  {value: '1', label: 'Arms & Shoulders'},
  {value: '2', label: 'Back & Biceps'},
  {value: '3', label: 'Chest & Back'},
  {value: '4', label: 'Chest & Triceps'},
  {value: '5', label: 'Glutes & Abs'},
  {value: '6', label: 'Lower Body'},
  {value: '7', label: 'Upper Body'},
  {value: '8', label: 'Whole Body'},
];
export const adjustDietPlanItems = [
  {
    value: 1,
    label: 'Decrease nutrients',
    descreiption:
      'To keep you on track, our calculations recommend a nutrient reduction for your next week.',
  },
  {
    value: 2,
    label: 'Repeat this week',
    descreiption:
      'You’re right on track! Keep doing what you’re doing, and stay consistent. You’re making excellent progress!',
  },
  {
    value: 3,
    label: 'Increase nutrients',
    descreiption:
      'To keep you on track, our calculations recommend a nutrient increases for your next week.',
  },
  {
    value: 4,
    label: 'Change goal',
    descreiption: 'Change my diet goal (188 lb by Sunday, Dec 10)',
  },
];
export const MENU_CONSTANTSـTHRESSDOTMENU = {
  STYLES: {
    BORDER_RADIUS: 10,
    ICON_WIDTH: 40,
  },
  ACTIONS: {
    DELETE: 'Delete',
    REMOVE: 'Remove',
  },
} as const;

export const optionsStylesThreeDotMenu = {
  optionsContainer: {
    padding: scale(space_4),
    width: 'auto',
    borderRadius: MENU_CONSTANTSـTHRESSDOTMENU.STYLES.BORDER_RADIUS,
  },
  optionsWrapper: {},
  optionWrapper: {},
  optionTouchable: {},
  optionText: {},
};
export const bodyFatData = [
  {
    male: {
      image: bodyFatManPercentage1,
      text: '<15 %',
    },
    female: {
      image: bodyFatFemalePercentage1,
      text: '<20 %',
    },
  },
  {
    male: {
      image: bodyFatManPercentage2,
      text: '15-22 %',
    },
    female: {
      image: bodyFatFemalePercentage2,
      text: '20-27 %',
    },
  },
  {
    male: {
      image: bodyFatManPercentage3,
      text: '22-30 %',
    },
    female: {
      image: bodyFatFemalePercentage3,
      text: '27-35 %',
    },
  },
  {
    male: {
      image: bodyFatManPercentage4,
      text: '>30 %',
    },
    female: {
      image: bodyFatFemalePercentage4,
      text: '>35 %',
    },
  },
];
export const categoryItem = [
  {title: 'All'},
  {title: 'Favorites'},
  {title: 'Sculp Proteins'},
  {title: 'Sculp Carbs'},
  {title: 'Sculp Fats'},
  {title: 'Common'},
  {title: 'Package'},
  {title: 'Custom'},
  {title: 'Resturants'},
];
