// config/supabaseSchema.js

/**
 * ✅ Supabase Schema Configuration
 * Auto-generated from Supabase table schemas
 */
export const SUPABASE_SCHEMA = {
  // ═══════════════════════════════════════════════════════════
  // Table: userSetHistoryLogs
  // ═══════════════════════════════════════════════════════════
  userSetHistoryLogs: {
    id: 'uuid',
    endTime: 'number',
    startTime: 'number',
    reps: 'text',
    weight: 'number',
    notes: 'text',
    injuries: 'text',
    userId: 'uuid',
    userMesocycleId: 'uuid',
    weightOffer: 'number',
    repsOffer: 'text',
    index: 'number',
    userMesocycleExercisesId: 'uuid',
    setType: 'number',
    skip: 'boolean',
    baseWeight: 'text',
    baseReps: 'text',
  },

  // ═══════════════════════════════════════════════════════════
  // Table: userMesocycleExercises
  // ═══════════════════════════════════════════════════════════
  userMesocycleExercises: {
    id: 'uuid',
    userId: 'uuid',
    userMesocycleDayId: 'uuid',
    group: 'text',
    date: 'text',
    startTime: 'text',
    endTime: 'text',
    jointPain: 'text',
    pumpRating: 'text',
    workload: 'text',
    soreness: 'text',
    week: 'number',
    userMesocycleId: 'uuid',
    index: 'number',
    exerciseName: 'text',
    indexGroup: 'number',
    idSoreness: 'uuid',
    exerciseId: 'uuid',
    isGenerateSets: 'boolean',
    comment: 'text',
    bodyWeight: 'number',
  },

  // ═══════════════════════════════════════════════════════════
  // Table: userMesocycleDays
  // ═══════════════════════════════════════════════════════════
  userMesocycleDays: {
    id: 'uuid',
    day: 'text',
    userId: 'uuid',
    userMesocycleId: 'uuid',
    date: 'text',
    index: 'number',
    startTime: 'text',
    endTime: 'text',
    week: 'number',
    start: 'boolean',
    indexInWeek: 'number',
    jsonSets: 'text',
  },

  // ═══════════════════════════════════════════════════════════
  // Table: userMesocycle
  // ═══════════════════════════════════════════════════════════
  userMesocycle: {
    id: 'uuid',
    name: 'text',
    weekReload: 'number',
    notes: 'text',
    userId: 'uuid',
    training: 'text',
    start: 'boolean',
    date: 'text',
    startWeek: 'number',
    endTime: 'text',
    countDay: 'number',
    groupProgressions: 'text',
    perWeekStyle: 'text',
    jsonData: 'text',
  },
  // ═══════════════════════════════════════════════════════════
  // Table: weekly_checkin
  // ═══════════════════════════════════════════════════════════
  weekly_checkin: {
    id: 'uuid',
    weight: 'number',
    diet: 'number',
    front_pic: 'text',
    back_pic: 'text',
    date: 'number',
    goal: 'number',
    mens: 'number',
    week: 'number',
    onboardingId: 'text',
    userMesocycle: 'text',
    side_pic: 'text',
    groupWeek: 'text',
    userId: 'uuid',
  },

  // ═══════════════════════════════════════════════════════════
  // Table: userSettings
  // ═══════════════════════════════════════════════════════════
  userSettings: {
    id: 'number',
    userId: 'uuid',
    mu: 'text',
    fullName: 'text',
    birth: 'timestamp',
    avatar: 'text',
    sex: 'text',
    currentWorkoutPlan: 'number',
    injuries: 'text',
    heightTall: 'text',
    comfortableWO: 'number',
    goal: 'number',
    fillQuestion: 'boolean',
    email: 'text',
    isOnboarding: 'boolean',
    weight: 'text',
    isDelete: 'boolean',
    shareCode: 'number',
    role: 'text',
  },

  // ═══════════════════════════════════════════════════════════
  // Table: userFavouriteFood
  // ═══════════════════════════════════════════════════════════
  userFavouriteFood: {
    id: 'uuid',
    tableId: 'text',
    tableName: 'text',
    userId: 'uuid',
  },

  // ═══════════════════════════════════════════════════════════
  // Table: userCustomFood
  // ═══════════════════════════════════════════════════════════
  userCustomFood: {
    item_id: 'uuid',
    userId: 'uuid',
    size: 'text',
    fat: 'number',
    carb: 'number',
    protein: 'number',
    fiber: 'number',
    item_name: 'text',
    carb_grams: 'number',
    fat_grams: 'number',
    protein_grams: 'number',
  },

  // ═══════════════════════════════════════════════════════════
  // Table: userCustomExercise
  // ═══════════════════════════════════════════════════════════
  userCustomExercise: {
    id: 'uuid',
    name: 'text',
    description: 'text',
    group: 'text',
    userId: 'uuid',
    viedo: 'text',
    equipmentId: 'number',
    bodyweight: 'number',
  },

  // ═══════════════════════════════════════════════════════════
  // Table: userCardioHistoryLogs
  // ═══════════════════════════════════════════════════════════
  userCardioHistoryLogs: {
    id: 'uuid',
    endTime: 'text',
    level: 'text',
    minutes: 'text',
    name: 'text',
    speed: 'text',
    userId: 'uuid',
    timeSelect: 'number',
    userMesocycle: 'uuid',
    steps: 'number',
  },

  // ═══════════════════════════════════════════════════════════
  // Table: onboardingDiet
  // ═══════════════════════════════════════════════════════════
  onboardingDiet: {
    id: 'uuid',
    bodyFat: 'number',
    weight: 'number',
    age: 'number',
    dietType: 'number',
    dietGoal: 'number',
    dietStartDate: 'text',
    sleepTime: 'json',
    workoutTime: 'json',
    busyTime: 'json',
    activityLevel: 'json',
    meals: 'json',
    weigh_in: 'json',
    notoficationTime: 'text',
    targetWeight: 'text',
    dietEndDate: 'text',
    protein: 'text',
    carbs: 'text',
    fat: 'text',
    BMR: 'text',
    workoutDays: 'text',
    diet: 'text',
    endDiet: 'boolean',
    step: 'text',
    userId: 'uuid',
    dietJson: 'text',
    updateDate: 'timestamp',
  },

  // ═══════════════════════════════════════════════════════════
  // Table: diet
  // ═══════════════════════════════════════════════════════════
  diet: {
    id: 'uuid',
    time: 'text',
    proteinT: 'number',
    carbsT: 'number',
    fatT: 'number',
    food: 'text',
    type: 'boolean',
    day: 'text',
    onboardingId: 'uuid',
    userId: 'uuid',
    protein: 'number',
    carbs: 'number',
    fat: 'number',
    status_food: 'boolean',
    typeDiet: 'text',
    index: 'number',
  },

  // ═══════════════════════════════════════════════════════════
  // Table: combo
  // ═══════════════════════════════════════════════════════════
  combo: {
    id: 'uuid',
    date: 'text',
    proteinT: 'number',
    carbsT: 'number',
    fatT: 'number',
    food: 'text',
    protein: 'number',
    carbs: 'number',
    fat: 'number',
    name: 'text',
    userId: 'uuid',
    time: 'text',
  },
};

/**
 * ✅ Type Mapping Guide:
 *
 * Supabase Type → Schema Type
 * ─────────────────────────────
 * uuid          → 'uuid'
 * text          → 'text'
 * int2/int4     → 'number'
 * numeric       → 'number'
 * float8        → 'number'
 * bool          → 'boolean'
 * timestamp     → 'timestamp'
 * json/jsonb    → 'json'
 */

export default SUPABASE_SCHEMA;
