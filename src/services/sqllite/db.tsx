import SQLite from 'react-native-sqlite-storage';
import {table} from '../supabase/tableName';
import {DELETE_ALL_DATA, UPDATE_ALL_DATA} from '../supabase/getSetData';
import {groupBy} from '~/functions';
import * as Sentry from '@sentry/react-native';
var RNFS = require('react-native-fs');
import NetInfo from '@react-native-community/netinfo';
import {DOWNLOAD_PHOTO} from '../supabase/weeklyCheckinData';
import {store} from '~/store';
import {syncCardioHistoryLog, syncUserSetting} from '~/functions/saveDataOther';
import {
  syncCustomFoodDB,
  syncFavFoodDB,
  syncOnboardingDiet,
  syncCombosDB,
  saveDietDB,
  saveEndOtherOnboardingDiet,
} from '~/functions/savaDataDiet';
import {
  syncMesocycleDelete,
  syncMesocycleDeleteMesocycle,
  syncMesocycleNotUpdate,
  syncMesocycleNotUpdateMesocycle,
  saveCustomExercises,
} from '~/functions/saveDataMesocycle';
import {txtErrorConnection} from '~/constants';

// SQLite.DEBUG(true);
// SQLite.enablePromise(true);
const db = SQLite.openDatabase(
  {
    name: 'sculp.db',
    location: 'default',
  },
  () => {
    console.log('Database opened');
  },
  error => {
    console.log('Error opening database: ', error);
  },
);
/// empty all table
export const emptyAllTables = () => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      // Get the list of tables in the database
      tx.executeSql(
        `SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%';`,
        [],
        (_, result) => {
          const tables = result.rows.raw().map(row => row.name);

          // Loop through each table and delete all data
          tables.forEach(tableName => {
            tx.executeSql(
              `DELETE FROM "${tableName}";`,
              [],
              () => {
                console.log(`Cleared table: ${tableName}`);
              },
              error => {
                console.log(`Error clearing table ${tableName}:`, error);
                reject(error);
              },
            );
          });
          resolve(true);
        },
        error => {
          console.log('Error fetching table names:', error);
        },
      );
    });
  });
};
// Create the table if it doesn't exist
export const createTable_All = () => {
  // Create the Exercises_All table
  db.transaction(tx => {
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS ${table.Exercises_All} (
        "id" TEXT PRIMARY KEY,
        "name" TEXT,
        "group" TEXT,
        "description" TEXT,
        "tips" TEXT,
        "equipmentId" INTEGER,
        "targetMuscleGroup" TEXT,
        "secondaryMuscleGroup" TEXT,
        "video" TEXT,
        "bodyweight" INTEGER
      )`,
      [],
      () => {
        console.log('Table created');
      },
      (tx, error) => {
        console.log('Error creating table: ', error);
      },
    );
  });
  // Create the WorkoutPlans_Men table
  db.transaction(tx => {
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS ${table.WorkoutPlans_Men} (
        "id" INTEGER PRIMARY KEY AUTOINCREMENT,
        "titleofmesocycle" TEXT,
        "bodypart" TEXT,
        "dayoftheweek" TEXT,
        "gender" TEXT,
        "workoutperweek" INTEGER,
        "progressionrate" TEXT
      )`,
      [],
      () => {
        console.log('Table created');
      },
      (tx, error) => {
        console.log('Error creating table: ', error);
      },
    );
  });
  // Create the WorkoutPlans_Woman table
  db.transaction(tx => {
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS ${table.WorkoutPlans_Woman} (
        "id" INTEGER PRIMARY KEY AUTOINCREMENT,
        "titleofmesocycle" TEXT,
        "bodypart" TEXT,
        "dayoftheweek" TEXT,
        "gender" TEXT,
        "workoutperweek" TEXT,
        "progressionrate" TEXT
      )`,
      [],
      () => {
        console.log('Table created');
      },
      (tx, error) => {
        console.log('Error creating table: ', error);
      },
    );
  });
  // Create the equipments table
  db.transaction(tx => {
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS ${table.equipments} (
        "id" INTEGER PRIMARY KEY AUTOINCREMENT,
        "name" TEXT,
        "category" TEXT,
        "subcategory" TEXT,
        "image" TEXT
      )`,
      [],
      () => {
        console.log('Table created');
      },
      (tx, error) => {
        console.log('Error creating table: ', error);
      },
    );
  });
  // Create the usermesocycles table
  db.transaction(tx => {
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS ${table.userMesocycle} (
        "id" TEXT PRIMARY KEY,
        "name" TEXT DEFAULT NULL,
        "weekReload" INTEGER DEFAULT NULL,
        "isSaveDB" INTEGER DEFAULT 1 NOT NULL,
        "notes" TEXT DEFAULT NULL,
        "isDelete" INTEGER DEFAULT 0, 
        "training" TEXT DEFAULT NULL, 
        "start" INTEGER DEFAULT NULL, 
        "date" TEXT DEFAULT NULL, 
        "startWeek" INTEGER DEFAULT NULL, 
        "endTime" TEXT DEFAULT NULL, 
        "countDay" INTEGER DEFAULT NULL,
        "groupProgressions" TEXT DEFAULT NULL, 
        "perWeekStyle" TEXT DEFAULT NULL,
        "userId" TEXT DEFAULT NULL,
        "jsonData" TEXT DEFAULT NULL
      )`,
      [],
      () => {
        console.log('Table created');
      },
      (tx, error) => {
        console.log('Error creating table: ', error);
      },
    );
  });
  // Create the userMesocycleDays table
  db.transaction(tx => {
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS ${table.userMesocycleDays} (
        "id" TEXT PRIMARY KEY,
        "day" TEXT, 
        "userMesocycleId" TEXT, 
        "isSaveDB" INTEGER DEFAULT 1 NOT NULL, 
        "isDelete" INTEGER DEFAULT 0, 
        "startTime" TEXT, 
        "endTime" TEXT, 
        "week" INTEGER, 
        "index" INTEGER, 
        "date" TEXT, 
        "start" INTEGER, 
        "indexInWeek" INTEGER, 
        "jsonSets" TEXT,
        "userId" TEXT DEFAULT NULL
      )`,
      [],
      () => {
        console.log('Table created');
      },
      (tx, error) => {
        console.log('Error creating table: ', error);
      },
    );
  });
  // Create the userMesocycleExercises table
  db.transaction(tx => {
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS ${table.userMesocycleExercises} (
        "id" TEXT PRIMARY KEY,
        "exerciseId" INTEGER, 
        "userMesocycleDayId" TEXT, 
        "isSaveDB" INTEGER DEFAULT 1 NOT NULL, 
        "isDelete" INTEGER DEFAULT 0, 
        "group" TEXT, 
        "date" TEXT, 
        "startTime" TEXT, 
        "endTime" TEXT, 
        "jointPain" TEXT, 
        "pumpRating" TEXT, 
        "workload" TEXT, 
        "soreness" TEXT, 
        "week" INTEGER, 
        "userMesocycleId" TEXT, 
        "index" INTEGER, 
        "exerciseName" TEXT, 
        "indexGroup" INTEGER, 
        "idSoreness" TEXT,
        "userId" TEXT DEFAULT NULL,
        "isGenerateSets" INTEGER DEFAULT 0,
        "comment" TEXT DEFAULT NULL,
        "bodyWeight" INTEGER DEFAULT NULL
      )`,
      [],
      () => {
        console.log('Table created');
      },
      (tx, error) => {
        console.log('Error creating table: ', error);
      },
    );
  });
  // Create the userSetHistoryLogs table
  db.transaction(tx => {
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS ${table.userSetHistoryLogs} (
        "id" TEXT PRIMARY KEY,
        "endTime" TEXT, 
        "startTime" TEXT, 
        "reps" TEXT, 
        "weight" TEXT, 
        "notes" TEXT, 
        "injuries" TEXT, 
        "isSaveDB" INTEGER DEFAULT 1 NOT NULL, 
        "userMesocycleExercisesId" TEXT, 
        "userMesocycleId" TEXT, 
        "weightOffer" TEXT, 
        "repsOffer" TEXT, 
        "isDelete" INTEGER DEFAULT 0, 
        "index" INTEGER, 
        "setType" INTEGER, 
        "skip" INTEGER, 
        "steps" INTEGER,
        "userId" TEXT DEFAULT NULL,
        "baseReps" TEXT, 
        "baseWeight" TEXT
      )`,
      [],
      () => {
        console.log('Table created');
      },
      (tx, error) => {
        console.log('Error creating table: ', error);
      },
    );
  });
  // Create the weekly_chekin table
  db.transaction(tx => {
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS ${table.weekly_checkin} (
        "id" TEXT PRIMARY KEY,
        "weight" INTEGER DEFAULT 0, 
        "diet" INTEGER, 
        "front_pic" TEXT, 
        "back_pic" TEXT, 
        "date" INTEGER, 
        "goal" INTEGER, 
        "mens" INTEGER DEFAULT 0, 
        "week" INTEGER, 
        "onboardingId" TEXT, 
        "userMesocycleId" TEXT, 
        "side_pic" TEXT, 
        "groupWeek" TEXT, 
        "userId" TEXT,
        isSaveDB INTEGER DEFAULT 1 NOT NULL,
        created_at TEXT
      )`,
      [],
      () => {
        console.log('Table created');
      },
      (tx, error) => {
        console.log('Error creating table: ', error);
      },
    );
  });
};
// Insert data Exercises_All
export const insertDataExercises_All = dataArray => {
  db.transaction(tx => {
    dataArray.forEach(data => {
      tx.executeSql(
        `INSERT INTO ${table.Exercises_All} ("id", "name", "group", "description", "tips", "equipmentId", "targetMuscleGroup", "secondaryMuscleGroup", "video", "bodyweight") VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          data.id,
          data.name,
          data['Alternative exercise'],
          data.description,
          data.tips,
          data.equipmentId,
          data.targetMuscleGroup,
          data.secondaryTargetMuscleGroup,
          data.video,
          data.bodyweight,
        ],
        (tx, result) => {
          console.log('Data inserted successfully');
        },
        (tx, error) => {
          console.log('Error inserting data: ', error);
        },
      );
    });
  });
};
// Insert data WorkoutPlans_Men
export const insertDataWorkoutPlans_Men = dataArray => {
  db.transaction(tx => {
    dataArray.forEach(data => {
      tx.executeSql(
        `INSERT INTO ${table.WorkoutPlans_Men} ("id", "titleofmesocycle", "bodypart", "dayoftheweek", "gender", "workoutperweek", "progressionrate") VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
          data.id,
          data['Title of Mesocycle'],
          data['Body Part'],
          data['Day of the week'],
          data.Gender,
          data['Workout Per week'],
          data['Progression Rate'],
        ],
        (tx, result) => {
          console.log('Data inserted successfully');
        },
        (tx, error) => {
          console.log('Error inserting data: ', error);
        },
      );
    });
  });
};
// Insert data WorkoutPlans_Woman
export const insertDataWorkoutPlans_Woman = dataArray => {
  try {
    db.transaction(tx => {
      dataArray.forEach(data => {
        tx.executeSql(
          `INSERT INTO ${table.WorkoutPlans_Woman} ("id", "titleofmesocycle", "bodypart", "dayoftheweek", "gender", "workoutperweek", "progressionrate") VALUES (?, ?, ?, ?, ?, ?, ?)`,
          [
            data.id,
            data['Title of Mesocycle'],
            data['Body Part'],
            data['Day of the week'],
            data.Gender,
            data['Workout Per week'],
            data['Progression Rate'],
          ],
          (tx, result) => {
            console.log('Data inserted successfully');
          },
          (tx, error) => {
            console.log('Error inserting data: ', error);
          },
        );
      });
    });
  } catch (error) {}
};
// Insert data Equipments
export const insertDataEquipments = dataArray => {
  try {
    RNFS.mkdir(`${RNFS.DocumentDirectoryPath}/sculp`);
    dataArray.forEach(data => {
      download(
        data.image,
        `${RNFS.DocumentDirectoryPath}/sculp/${data.id}.webp`,
      );
    });

    db.transaction(tx => {
      dataArray.forEach(data => {
        tx.executeSql(
          `INSERT INTO ${table.equipments} ("id", "name", "category", "subcategory", "image") VALUES (?, ?, ?, ?, ?)`,
          [data.id, data.name, data.category, data.subcategory, data.image],
          (tx, result) => {
            console.log('Data inserted successfully');
          },
          (tx, error) => {
            console.log('Error inserting data: ', error);
          },
        );
      });
    });
  } catch (error) {}
};
// Insert data userMesocycle
export const insertDataUserMesocycles = (dataArray, isStart, isSaveDB) => {
  try {
    db.transaction(tx => {
      dataArray.forEach(data => {
        // ابتدا بررسی می‌کنیم که آیا رکورد با id موجود است یا خیر
        tx.executeSql(
          `SELECT * FROM ${table.userMesocycle} WHERE id = ?`,
          [data.id],
          (tx, results) => {
            if (results.rows.length > 0) {
              // اگر رکورد وجود دارد، آن را به‌روزرسانی می‌کنیم
              tx.executeSql(
                `UPDATE ${table.userMesocycle} SET 
                  name = ?, 
                  weekReload = ?, 
                  isSaveDB = ?, 
                  notes = ?, 
                  isDelete = ?, 
                  training = ?, 
                  start = ?, 
                  date = ?, 
                  startWeek = ?, 
                  endTime = ?, 
                  countDay = ?, 
                  groupProgressions = ?, 
                  perWeekStyle = ?, 
                  jsonData = ?, 
                WHERE id = ?`,
                [
                  data.name,
                  data.weekReload,
                  isSaveDB,
                  data.notes,
                  0, // isDelete
                  data.training,
                  isStart == null ? Number(data.start) : isStart,
                  data.date,
                  data.startWeek,
                  data.endTime,
                  data.countDay,
                  data.groupProgressions,
                  data.perWeekStyle,
                  data.jsonData,
                  data.id, // id برای شناسایی رکورد به‌روزرسانی
                ],
                (tx, result) => {
                  console.log('Data updated successfully');
                },
                (tx, error) => {
                  console.log('Error updating data: ', error);
                },
              );
            } else {
              // اگر رکورد وجود ندارد، آن را وارد می‌کنیم
              tx.executeSql(
                `INSERT INTO ${table.userMesocycle} ("id", "name", "weekReload", "isSaveDB", "notes", "isDelete", "training", "start", "date", "startWeek", "endTime", "countDay", "groupProgressions", "perWeekStyle", "userId", "jsonData") VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
                [
                  data.id,
                  data.name,
                  data.weekReload,
                  isSaveDB,
                  data.notes,
                  0,
                  data.training,
                  isStart == null ? Number(data.start) : isStart,
                  data.date,
                  data.startWeek,
                  data.endTime,
                  data.countDay,
                  data.groupProgressions,
                  data.perWeekStyle,
                  data.userId,
                  data.jsonData,
                ],
                (tx, result) => {
                  console.log('Data inserted successfully');
                },
                (tx, error) => {
                  console.log('Error inserting data: ', error);
                },
              );
            }
          },
          (tx, error) => {
            console.log('Error checking for existing data: ', error);
          },
        );
      });
    });
  } catch (error) {
    console.log('Transaction error: ', error);
  }
};
// Insert data userMesocycleDays
export const insertDataUserMesocycleDays = (dataArray, isSaveDB) => {
  try {
    db.transaction(tx => {
      dataArray.forEach(data => {
        // ابتدا بررسی می‌کنیم که آیا رکورد با id موجود است یا خیر
        tx.executeSql(
          `SELECT * FROM ${table.userMesocycleDays} WHERE id = ?`,
          [data.id],
          (tx, results) => {
            if (results.rows.length > 0) {
              // اگر رکورد وجود دارد، آن را به‌روزرسانی می‌کنیم
              tx.executeSql(
                `UPDATE ${table.userMesocycleDays} SET 
                  day = ?, 
                  isSaveDB = ?, 
                  notes = ?, 
                  isDelete = ?, 
                  training = ?, 
                  start = ?, 
                  date = ?, 
                  startWeek = ?, 
                  endTime = ?, 
                  countDay = ?, 
                  groupProgressions = ?, 
                  perWeekStyle = ?, 
                  jsonSets = ? ,
                WHERE id = ?`,
                [
                  data.day,
                  isSaveDB,
                  data.notes,
                  0,
                  data.training,
                  data.start,
                  data.date,
                  data.startWeek,
                  data.endTime,
                  data.countDay,
                  data.groupProgressions,
                  data.perWeekStyle,
                  data.jsonSets,
                  data.id, // id برای شناسایی رکورد به‌روزرسانی
                ],
                (tx, result) => {
                  console.log('Data updated successfully');
                },
                (tx, error) => {
                  console.log('Error updating data: ', error);
                },
              );
            } else {
              // اگر رکورد وجود ندارد، آن را وارد می‌کنیم
              tx.executeSql(
                `INSERT INTO ${table.userMesocycleDays} ("id", "day", "userMesocycleId", "isSaveDB", "isDelete", "startTime", "endTime", "week", "index", "date", "start", "indexInWeek", "jsonSets", "userId") VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
                [
                  data.id,
                  data.day,
                  data.userMesocycleId,
                  isSaveDB,
                  0,
                  data.startTime,
                  data.endTime,
                  data.week,
                  data.index,
                  data.date,
                  data.start,
                  data.indexInWeek,
                  data.jsonSets,
                  data.userId,
                ],
                (tx, result) => {
                  console.log('Data inserted successfully');
                },
                (tx, error) => {
                  console.log('Error inserting data: ', error);
                },
              );
            }
          },
          (tx, error) => {
            console.log('Error checking for existing data: ', error);
          },
        );
      });
    });
  } catch (error) {
    console.log('Transaction error: ', error);
  }
};
// Insert data userMesocycleExercises
export const insertDataUserMesocycleExercises = (dataArray, isSaveDB) => {
  try {
    db.transaction(tx => {
      dataArray.forEach(data => {
        // ابتدا بررسی می‌کنیم که آیا رکورد با id موجود است یا خیر
        tx.executeSql(
          `SELECT * FROM ${table.userMesocycleExercises} WHERE id = ?`,
          [data.id],
          (tx, results) => {
            if (results.rows.length > 0) {
              // اگر رکورد وجود دارد، آن را به‌روزرسانی می‌کنیم
              tx.executeSql(
                `UPDATE ${table.userMesocycleExercises} SET 
                  exerciseId = ?, 
                  isSaveDB = ?, 
                  isDelete = ?, 
                  group = ?, 
                  date = ?, 
                  startTime = ?, 
                  endTime = ?, 
                  jointPain = ?, 
                  pumpRating = ?, 
                  workload = ?, 
                  soreness = ?, 
                  week = ? ,
                  index = ?, 
                  exerciseName = ?, 
                  indexGroup = ? ,
                  idSoreness = ? ,
                  isGenerateSets = ? ,
                  comment = ? ,
                  bodyWeight = ?,
                WHERE id = ?`,
                [
                  data.exerciseId,
                  isSaveDB,
                  0,
                  data.group,
                  data.date,
                  data.startTime,
                  data.endTime,
                  data.jointPain,
                  data.pumpRating,
                  data.workload,
                  data.soreness,
                  data.week,
                  data.index,
                  data.exerciseName,
                  data.indexGroup,
                  data.idSoreness,
                  data.isGenerateSets,
                  data.comment,
                  data.bodyWeight,
                  data.id, // id برای شناسایی رکورد به‌روزرسانی
                ],
                (tx, result) => {
                  console.log('Data updated successfully');
                },
                (tx, error) => {
                  console.log('Error updating data: ', error);
                },
              );
            } else {
              // اگر رکورد وجود ندارد، آن را وارد می‌کنیم
              tx.executeSql(
                `INSERT INTO ${table.userMesocycleExercises} ("id", "exerciseId", "userMesocycleDayId", "isSaveDB", "isDelete", "group", "date", "startTime", "endTime", "jointPain", "pumpRating", "workload", "soreness", "week", "userMesocycleId", "index", "exerciseName", "indexGroup", "idSoreness", "isGenerateSets", "comment", "bodyWeight", "userId") VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ? ,?, ?)`,
                [
                  data.id,
                  data.exerciseId,
                  data.userMesocycleDayId,
                  isSaveDB,
                  0,
                  data.group,
                  data.date,
                  data.startTime,
                  data.endTime,
                  data.jointPain,
                  data.pumpRating,
                  data.workload,
                  data.soreness,
                  data.week,
                  data.userMesocycleId,
                  data.index,
                  data.exerciseName,
                  data.indexGroup,
                  data.idSoreness,
                  data.isGenerateSets,
                  data.comment,
                  data.bodyWeight,
                  data.userId,
                ],
                (tx, result) => {
                  console.log('Data inserted successfully');
                },
                (tx, error) => {
                  console.log('Error inserting data: ', error);
                },
              );
            }
          },
          (tx, error) => {
            console.log('Error checking for existing data: ', error);
          },
        );
      });
    });
  } catch (error) {
    console.log('Transaction error: ', error);
  }
};
// Insert data userSetHistoryLogs
export const insertDataUserSetHistoryLogs = (dataArray, isSaveDB) => {
  try {
    db.transaction(tx => {
      dataArray.forEach(data => {
        // ابتدا بررسی می‌کنیم که آیا رکورد با id موجود است یا خیر
        tx.executeSql(
          `SELECT * FROM ${table.userSetHistoryLogs} WHERE id = ?`,
          [data.id],
          (tx, results) => {
            if (results.rows.length > 0) {
              // اگر رکورد وجود دارد، آن را به‌روزرسانی می‌کنیم
              tx.executeSql(
                `UPDATE ${table.userSetHistoryLogs} SET 
                  endTime = ?, 
                  startTime = ?, 
                  reps = ?, 
                  weight = ?, 
                  notes = ?, 
                  injuries = ?, 
                  isSaveDB = ?, 
                  weightOffer = ?, 
                  repsOffer = ?, 
                  isDelete = ?, 
                  index = ?, 
                  setType = ? ,
                  skip = ?, 
                  steps = ?, 
                  baseReps = ?, 
                  baseWeight = ?,
                WHERE id = ?`,
                [
                  data.endTime,
                  data.startTime,
                  data.reps,
                  data.weight,
                  data.notes,
                  data.injuries,
                  isSaveDB,
                  data.weightOffer,
                  data.repsOffer,
                  0,
                  data.index,
                  data.setType,
                  data.skip,
                  data.steps,
                  data.baseReps,
                  data.baseWeight,
                  data.id, // id برای شناسایی رکورد به‌روزرسانی
                ],
                (tx, result) => {
                  console.log('Data updated successfully');
                },
                (tx, error) => {
                  console.log('Error updating data: ', error);
                },
              );
            } else {
              // اگر رکورد وجود ندارد، آن را وارد می‌کنیم
              tx.executeSql(
                `INSERT INTO ${table.userSetHistoryLogs} ("id", "endTime", "startTime", "reps", "weight", "notes", "injuries", "isSaveDB", "userMesocycleExercisesId", "userMesocycleId", "weightOffer", "repsOffer", "isDelete", "index", "setType", "skip", "steps", "userId", "baseReps", "baseWeight") VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
                [
                  data.id,
                  data.endTime,
                  data.startTime,
                  data.reps,
                  data.weight,
                  data.notes,
                  data.injuries,
                  isSaveDB,
                  data.userMesocycleExercisesId,
                  data.userMesocycleId,
                  data.weightOffer,
                  data.repsOffer,
                  0,
                  data.index,
                  data.setType,
                  data.skip,
                  data.steps,
                  data.userId,
                  data.baseReps,
                  data.baseWeight,
                ],
                (tx, result) => {
                  console.log('Data inserted successfully');
                },
                (tx, error) => {
                  console.log('Error inserting data: ', error);
                },
              );
            }
          },
          (tx, error) => {
            console.log('Error checking for existing data: ', error);
          },
        );
      });
    });
  } catch (error) {
    console.log('Transaction error: ', error);
  }
};
// Insert data userSetHistoryLogs
export const insertDataWeeklyChekin = async (dataArray, isSaveDB) => {
  try {
    db.transaction(tx => {
      dataArray.forEach(async data => {
        tx.executeSql(
          `INSERT INTO ${table.weekly_checkin} ("id", "weight", "diet", "front_pic", "back_pic", "date", "goal", "mens", "week", "onboardingId", "userMesocycleId", "side_pic", "groupWeek", "userId", "isSaveDB", "created_at") VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            data.id,
            data.weight,
            data.diet,
            data.front_pic,
            data.back_pic,
            new Date().toISOString(),
            data.goal,
            data.mens,
            data.week,
            data.onboardingId,
            data.userMesocycleId,
            data.side_pic,
            data.groupWeek,
            data.userId,
            isSaveDB,
            data.created_at,
          ],
          (tx, result) => {
            console.log('Data inserted successfully');
          },
          (tx, error) => {
            console.log('Error inserting data: ', error);
          },
        );

        if (data.back_pic && data.front_pic && data.side_pic && isSaveDB) {
          await downloadWeeklyChekin(
            data.front_pic,
            `${RNFS.DocumentDirectoryPath}/sculp/${data.front_pic}`,
          );
          await downloadWeeklyChekin(
            data.back_pic,
            `${RNFS.DocumentDirectoryPath}/sculp/${data.back_pic}`,
          );
          await downloadWeeklyChekin(
            data.side_pic,
            `${RNFS.DocumentDirectoryPath}/sculp/${data.side_pic}`,
          );
        }
      });
    });
  } catch (error) {}
};
export const getDatadb = (tableName, filter) => {
  return new Promise((resolve, reject) => {
    try {
      db.transaction(tx => {
        tx.executeSql(
          filter
            ? `SELECT * FROM ${tableName} ${filter}`
            : `SELECT * FROM ${tableName}`, // Use the tableName parameter
          [],
          (tx, results) => {
            let data = [];
            for (let i = 0; i < results.rows.length; i++) {
              data.push(results.rows.item(i)); // Push each row into an array
            }
            resolve(data); // Resolve the promise with the data
          },
          (tx, error) => {
            console.log('Error fetching data from SQLite: ', tx);
            reject(error); // Reject the promise in case of an error
          },
        );
      });
    } catch (error) {
      reject(error); // Reject the promise in case of an exception
    }
  });
};
export const updateDatadb = (tableName, lableData, data) => {
  return new Promise((resolve, reject) => {
    try {
      db.transaction(tx => {
        tx.executeSql(
          `UPDATE ${tableName} SET ${lableData}`,
          data,
          (tx, result) => {
            console.log('Data updated successfully');
            resolve(true);
          },
          (tx, error) => {
            console.log('Error updating data: ', error);
          },
        );
      });
    } catch (error) {
      reject(error); // Reject the promise in case of an exception
    }
  });
};
export const updateDatasdb = (tableName, lableData, dataArray) => {
  return new Promise((resolve, reject) => {
    try {
      db.transaction(tx => {
        Promise.all(
          dataArray.map(
            data =>
              new Promise((resolveQuery, rejectQuery) => {
                tx.executeSql(
                  `UPDATE ${tableName} SET ${lableData}`,
                  data,
                  (_, result) => {
                    if (result.rowsAffected > 0) {
                      resolveQuery(result);
                    } else {
                      resolveQuery(null);
                    }
                  },
                  (_, error) => {
                    console.error('SQL Error:', error);
                    rejectQuery(error);
                    return false;
                  },
                );
              }),
          ),
        )
          .then(results => {
            resolve(results);
          })
          .catch(error => {
            console.error('Update Error:', error);
            reject(error);
          });
      });
    } catch (error) {
      console.error('Transaction Error:', error);
      reject(error);
    }
  });
};
export const deleteDatadb = (tableName, ids) => {
  const placeholders = ids.map(() => '?').join(','); // Create placeholders like "?, ?, ?"

  return new Promise((resolve, reject) => {
    try {
      db.transaction(tx => {
        // Execute the DELETE query using placeholders and passing the ids array
        tx.executeSql(
          `DELETE FROM ${tableName} WHERE id IN (${placeholders})`,
          ids, // Pass the entire array of ids
          (tx, result) => {
            console.log('Data deleted successfully');
            resolve(true); // Resolve the promise if successful
          },
          (tx, error) => {
            console.log('Error deleting data: ', error);
            reject(error); // Reject the promise in case of an error
          },
        );
      });
    } catch (error) {
      reject(error); // Reject the promise in case of an exception
    }
  });
};
export const updateMesocycledb = (
  dataUserMesocycle,
  dataUserMesocycleDays,
  dataUserMesocycleExercises,
  dataUserSetHistoyLogs,
) => {
  insertDataUserMesocycles([dataUserMesocycle], 0, 0);
  insertDataUserMesocycleDays(dataUserMesocycleDays, 0);
  insertDataUserMesocycleExercises(dataUserMesocycleExercises, 0);
  insertDataUserSetHistoryLogs(dataUserSetHistoyLogs, 0);
};
export const getDataNotUpdate = (tableName, isDelete) => {
  return new Promise((resolve, reject) => {
    try {
      if (!db) {
        console.error('Database is not initialized');
        reject('Database not initialized');
        return;
      }
      db.transaction(tx => {
        tx.executeSql(
          // `SELECT * FROM ${tableName}`,
          isDelete
            ? `SELECT * FROM ${tableName} WHERE isSaveDB = 0 AND isDelete = 0`
            : `SELECT * FROM ${tableName} WHERE isSaveDB = 0`,
          [],
          (tx, results) => {
            let data = [];
            for (let i = 0; i < results.rows.length; i++) {
              if (results.rows.item(i).id) {
                data.push(results.rows.item(i));
              }
            }
            resolve(data);
          },
          (tx, error) => {
            console.error('Error fetching data:', error);
            reject(error);
          },
        );
      });
    } catch (error) {
      console.error('Unexpected error:', error);
      reject(error);
    }
  });
};
export const getDataNotUpdateForSyncMesocycle = async (
  tableName,
  isUserMesocycle,
  userMesocycleId,
) => {
  return new Promise((resolve, reject) => {
    try {
      if (!db) {
        console.error('Database is not initialized');
        reject('Database not initialized');
        return;
      }
      db.transaction(tx => {
        tx.executeSql(
          // `SELECT * FROM ${tableName}`,
          isUserMesocycle
            ? `SELECT * FROM ${tableName} WHERE isDelete = 0 AND id = '${userMesocycleId}'`
            : `SELECT * FROM ${tableName} WHERE isDelete = 0 AND userMesocycleId = '${userMesocycleId}'`,

          [],
          (tx, results) => {
            let data = [];
            for (let i = 0; i < results.rows.length; i++) {
              if (results.rows.item(i).id) {
                data.push(results.rows.item(i));
              }
            }
            resolve(data);
          },
          (tx, error) => {
            console.error('Error fetching data:', error);
            reject(error);
          },
        );
      });
    } catch (error) {
      console.error('Unexpected error:', error);
      reject(error);
    }
  });
};
export const getDataNotDeleteForSyncMesocycle = (
  tableName,
  isUserMesocycle,
  userMesocycleId,
) => {
  return new Promise((resolve, reject) => {
    try {
      db.transaction(tx => {
        tx.executeSql(
          isUserMesocycle
            ? `SELECT * FROM ${tableName} WHERE isDelete = 1 AND id = '${userMesocycleId}'`
            : `SELECT * FROM ${tableName} WHERE isDelete = 1 AND userMesocycleId = '${userMesocycleId}'`,
          [],
          (tx, results) => {
            let data = [];
            for (let i = 0; i < results.rows.length; i++) {
              const item = results.rows.item(i);
              const {isSaveDB, isDelete, nameTemplate, indexInWeek, ...rest} =
                item;
              data.push(rest); // Push each row into an array
            }
            resolve(data); // Resolve the promise with the data
          },
          (tx, error) => {
            console.log(
              'Error fetching data from SQLite  getDataNotUpdate: ',
              error,
            );
            reject(error); // Reject the promise in case of an error
          },
        );
      });
    } catch (error) {
      reject(error); // Reject the promise in case of an exception
    }
  });
};
export const getDataNotDelete = tableName => {
  return new Promise((resolve, reject) => {
    try {
      db.transaction(tx => {
        tx.executeSql(
          `SELECT * FROM ${tableName} WHERE isSaveDB = 0 AND isDelete = 1`,
          [],
          (tx, results) => {
            let data = [];
            for (let i = 0; i < results.rows.length; i++) {
              const item = results.rows.item(i);
              const {isSaveDB, isDelete, nameTemplate, indexInWeek, ...rest} =
                item;
              data.push(rest); // Push each row into an array
            }
            resolve(data); // Resolve the promise with the data
          },
          (tx, error) => {
            console.log(
              'Error fetching data from SQLite  getDataNotUpdate: ',
              error,
            );
            reject(error); // Reject the promise in case of an error
          },
        );
      });
    } catch (error) {
      reject(error); // Reject the promise in case of an exception
    }
  });
};
export const updateDataNotUpdated = data => {
  return new Promise((resolve, reject) => {
    try {
      const largerData = Math.ceil(
        data.reduce((max, current) => {
          return current.data.length > max.data.length ? current : max;
        }).data.length / 100,
      );
      NetInfo.fetch().then(async () => {
        [...Array(largerData).keys()].forEach(async item => {
          const truncatedData = data
            .map(table => {
              const slicedData = table.data.slice(item * 100, (item + 1) * 100); // Get only the first 100 items
              // Check if the sliced data is empty
              if (slicedData.length === 0) {
                return null; // Or you can choose to skip processing this table
              }
              return {
                ...table,
                data: slicedData,
              };
            })
            .filter(item => item !== null);

          const res = await UPDATE_ALL_DATA(truncatedData);

          if (res.isSuccess) {
            if (res.data.upserted_data.length > 0) {
              const groupByTable = groupBy(res.data.upserted_data, 'table');

              Object.keys(groupByTable).forEach(async tableName => {
                if (groupByTable[tableName].length > 0) {
                  await updateDatasdb(
                    tableName,
                    'isSaveDB = ? WHERE id = ?',
                    groupByTable[tableName].map(item => [1, `${item.id}`]),
                  );
                }
              });
              resolve(res.isSuccess);
            } else {
              resolve(true);
            }
          } else {
            if (res?.error?.message === txtErrorConnection) {
              getAllDataNotUpdate();
            } else {
              if (res.error?.message !== txtErrorConnection) {
                debugger;
                Sentry.captureException(
                  new Error(
                    'MyFunction Mesocycle failed: ' + res.error.message,
                  ),
                );
              }
            }
          }
        });
      });
    } catch (error) {
      console.error('Error in getAllDataNotUpdate:', error);
      if (error?.message !== txtErrorConnection) {
        debugger;
        Sentry.captureException(
          new Error('MyFunction Mesocycle failed: ' + error?.message),
        );
      }
      reject(error);
    }
  });
};
export const getAllDataNotUpdateMesocycle = async () => {
  return new Promise(async (resolve, reject) => {
    const userMesocycle = store.getState().userMesocycle.value; // Access the Redux store directly
    let data = [];
    const dataMesocycles = await getDataNotUpdateForSyncMesocycle(
      table.userMesocycle,
      true,
      userMesocycle?.id,
    );
    if (dataMesocycles?.length > 0) {
      data.push({
        tableName: table.userMesocycle,
        data: dataMesocycles,
      });
    }
    const dataMesocycleDays = await getDataNotUpdateForSyncMesocycle(
      table.userMesocycleDays,
      false,
      userMesocycle?.id,
    );
    if (dataMesocycleDays?.length > 0) {
      data.push({
        tableName: table.userMesocycleDays,
        data: dataMesocycleDays,
      });
    }
    const dataMesocycleExercises = await getDataNotUpdateForSyncMesocycle(
      table.userMesocycleExercises,
      false,
      userMesocycle?.id,
    );
    if (dataMesocycleExercises?.length > 0) {
      data.push({
        tableName: table.userMesocycleExercises,
        data: dataMesocycleExercises,
      });
    }
    const dataUserSetHistoryLogs = await getDataNotUpdateForSyncMesocycle(
      table.userSetHistoryLogs,
      false,
      userMesocycle?.id,
    );
    if (dataUserSetHistoryLogs?.length > 0) {
      data.push({
        tableName: table.userSetHistoryLogs,
        data: dataUserSetHistoryLogs,
      });
    }

    if (data.length > 0) {
      const res = await updateDataNotUpdated(data);
      resolve(res);
    } else {
      resolve(true);
    }
  });
};
export const getAllDataNotUpdate = async () => {
  return new Promise(async (resolve, reject) => {
    let data = [];
    const dataMesocycles = await getDataNotUpdate(table.userMesocycle, true);
    if (dataMesocycles?.length > 0) {
      data.push({
        tableName: table.userMesocycle,
        data: dataMesocycles,
      });
    }
    const dataMesocycleDays = await getDataNotUpdate(
      table.userMesocycleDays,
      true,
    );
    if (dataMesocycleDays?.length > 0) {
      data.push({
        tableName: table.userMesocycleDays,
        data: dataMesocycleDays,
      });
    }
    const dataMesocycleExercises = await getDataNotUpdate(
      table.userMesocycleExercises,
      true,
    );
    if (dataMesocycleExercises?.length > 0) {
      data.push({
        tableName: table.userMesocycleExercises,
        data: dataMesocycleExercises,
      });
    }
    const dataUserSetHistoryLogs = await getDataNotUpdate(
      table.userSetHistoryLogs,
      true,
    );
    if (dataUserSetHistoryLogs?.length > 0) {
      data.push({
        tableName: table.userSetHistoryLogs,
        data: dataUserSetHistoryLogs,
      });
    }
    const dataWeeklyCheckin = await getDataNotUpdate(
      table.weekly_checkin,
      false,
    );
    if (dataWeeklyCheckin?.length > 0) {
      data.push({
        tableName: table.weekly_checkin,
        data: dataWeeklyCheckin,
      });
    }

    if (data.length > 0) {
      const res = await updateDataNotUpdated(data);
      resolve(res);
    } else {
      resolve(true);
    }
  });
};
export const getAllDataNotDelete = async () => {
  return new Promise(async (resolve, reject) => {
    let data = [];
    const dataMesocycles = await getDataNotDelete(table.userMesocycle);
    if (dataMesocycles.length > 0) {
      data.push({
        tableName: table.userMesocycle,
        data: dataMesocycles?.map(item => ({
          id: item.id,
        })),
      });
    }
    const dataMesocycleDays = await getDataNotDelete(table.userMesocycleDays);
    if (dataMesocycleDays.length > 0) {
      data.push({
        tableName: table.userMesocycleDays,
        data: dataMesocycleDays?.map(item => ({
          id: item.id,
        })),
      });
    }
    const dataMesocycleExercises = await getDataNotDelete(
      table.userMesocycleExercises,
    );

    if (dataMesocycleExercises.length > 0) {
      data.push({
        tableName: table.userMesocycleExercises,
        data: dataMesocycleExercises?.map(item => ({
          id: item.id,
        })),
      });
    }
    const dataUserSetHistoryLogs = await getDataNotDelete(
      table.userSetHistoryLogs,
    );
    if (dataUserSetHistoryLogs.length > 0) {
      data.push({
        tableName: table.userSetHistoryLogs,
        data: dataUserSetHistoryLogs?.map(item => ({
          id: item.id,
        })),
      });
    }
    if (data.length > 0) {
      NetInfo.fetch().then(async () => {
        const res = await DELETE_ALL_DATA(data);
        if (res.isSuccess) {
          if (res.data.deleted_data.length > 0) {
            const groupByTable = groupBy(res.data.deleted_data, 'table');

            Object.keys(groupByTable).forEach(async tableName => {
              await deleteDatadb(
                tableName,
                groupByTable[tableName].map(item => `${item.id}`),
              );
            });
            resolve(res.isSuccess);
          } else {
            resolve(true);
          }
        } else {
          if (res?.error?.message === txtErrorConnection) {
            getAllDataNotDelete();
          } else {
            if (res?.error?.message !== txtErrorConnection) {
              debugger;
              Sentry.captureException(
                new Error('MyFunction Mesocycle failed: ' + res.error.message),
              );
            }
            reject(error);
          }
        }
      });
    } else {
      resolve(true);
    }
  });
};
export const getAllDataNotDeleteMesocycle = async () => {
  return new Promise(async (resolve, reject) => {
    const userMesocycle = store.getState().userMesocycle.value; // Access the Redux store directly
    let data = [];
    const dataMesocycles = await getDataNotDeleteForSyncMesocycle(
      table.userMesocycle,
      true,
      userMesocycle?.id,
    );
    if (dataMesocycles.length > 0) {
      data.push({
        tableName: table.userMesocycle,
        data: dataMesocycles?.map(item => ({
          id: item.id,
        })),
      });
    }

    const dataMesocycleDays = await getDataNotDeleteForSyncMesocycle(
      table.userMesocycleDays,
      false,
      userMesocycle?.id,
    );
    if (dataMesocycleDays.length > 0) {
      data.push({
        tableName: table.userMesocycleDays,
        data: dataMesocycleDays?.map(item => ({
          id: item.id,
        })),
      });
    }
    const dataMesocycleExercises = await getDataNotDeleteForSyncMesocycle(
      table.userMesocycleExercises,
      false,
      userMesocycle?.id,
    );
    if (dataMesocycleExercises.length > 0) {
      data.push({
        tableName: table.userMesocycleExercises,
        data: dataMesocycleExercises?.map(item => ({
          id: item.id,
        })),
      });
    }
    const dataUserSetHistoryLogs = await getDataNotDeleteForSyncMesocycle(
      table.userSetHistoryLogs,
      false,
      userMesocycle?.id,
    );
    if (dataUserSetHistoryLogs.length > 0) {
      data.push({
        tableName: table.userSetHistoryLogs,
        data: dataUserSetHistoryLogs?.map(item => ({
          id: item.id,
        })),
      });
    }
    if (data.length > 0) {
      NetInfo.fetch().then(async () => {
        const res = await DELETE_ALL_DATA(data);
        if (res.isSuccess) {
          if (res.data.deleted_data.length > 0) {
            const groupByTable = groupBy(res.data.deleted_data, 'table');

            Object.keys(groupByTable).forEach(async tableName => {
              await deleteDatadb(
                tableName,
                groupByTable[tableName].map(item => `${item.id}`),
              );
            });
            resolve(res.isSuccess);
          } else {
            resolve(true);
          }
        } else {
          if (res?.error?.message === txtErrorConnection) {
            getAllDataNotDelete();
          } else {
            if (res?.error?.message !== txtErrorConnection) {
              debugger;
              Sentry.captureException(
                new Error('MyFunction Mesocycle failed: ' + res.error.message),
              );
            }
            reject(error);
          }
        }
      });
    } else {
      resolve(true);
    }
  });
};
export const syncAllData = async () => {
  return new Promise(async (resolve, reject) => {
    let flag = false;
    flag = await syncMesocycleDelete(reject);
    flag = await syncMesocycleDeleteMesocycle(reject);
    flag = await syncMesocycleNotUpdate(reject);
    flag = await syncMesocycleNotUpdateMesocycle(reject);
    flag = await syncUserSetting(null, null, reject);
    flag = await syncCardioHistoryLog(reject);
    flag = await syncOnboardingDiet(null, reject);
    flag = await syncFavFoodDB(reject);
    flag = await syncCustomFoodDB(reject);
    flag = await syncCombosDB(reject);
    flag = await saveDietDB(null, null, reject);
    flag = await saveEndOtherOnboardingDiet(reject);
    flag = await saveCustomExercises(reject);
    resolve(flag === true);
  });
};
function download(fromUrl: string, toFile: string) {
  RNFS.downloadFile({
    fromUrl: fromUrl,
    toFile: toFile,
  })
    .promise.then((response: any) => {
      console.log('Downlaod Image', fromUrl, toFile);
    })
    .catch((error: any) => {
      if (error.code != 'ENOENT') {
        download(fromUrl, toFile);
      }
      console.log('Error  Downlaod Image', fromUrl, error);
    });
}
async function downloadWeeklyChekin(fromUrl: string, toFile: string) {
  const data = await DOWNLOAD_PHOTO(`${fromUrl}`);
  const sculpPath = `${RNFS.DocumentDirectoryPath}/sculp`;
  const exists = await RNFS.exists(sculpPath);

  if (!exists) {
    await RNFS.mkdir(sculpPath);
    console.log('Sculp directory created at:', sculpPath);
  }

  const response = await RNFS.downloadFile({
    fromUrl: data?.signedUrl,
    toFile: toFile,
  }).promise;
  console.log('Download complete!', response);

  // بررسی وجود فایل
  const exists1 = await RNFS.exists(toFile);
  console.log('File exists:', exists1);
}
