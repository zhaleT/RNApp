#import "HealthKitBridge.h"
#import <HealthKit/HealthKit.h>

@implementation HealthKitBridge

RCT_EXPORT_MODULE();

// درخواست مجوز
RCT_EXPORT_METHOD(requestAuthorization : (RCTPromiseResolveBlock)
                      resolve rejecter : (RCTPromiseRejectBlock)reject) {
  if (![HKHealthStore isHealthDataAvailable]) {
    reject(@"unavailable", @"HealthKit not available on this device", nil);
    return;
  }

  HKHealthStore *healthStore = [[HKHealthStore alloc] init];
  HKQuantityType *stepType = [HKQuantityType
      quantityTypeForIdentifier:HKQuantityTypeIdentifierStepCount];

  NSSet *readTypes = [NSSet setWithObject:stepType];

  [healthStore
      requestAuthorizationToShareTypes:nil
                             readTypes:readTypes
                            completion:^(BOOL success, NSError *error) {
                              dispatch_async(dispatch_get_main_queue(), ^{
                                if (success) {
                                  resolve(@(YES));
                                } else {
                                  reject(@"auth_failed",
                                         error.localizedDescription
                                             ?: @"Authorization failed",
                                         error);
                                }
                              });
                            }];
}

// دریافت تعداد قدم‌ها
RCT_EXPORT_METHOD(getStepCount : (RCTPromiseResolveBlock)
                      resolve rejecter : (RCTPromiseRejectBlock)reject) {
  HKHealthStore *healthStore = [[HKHealthStore alloc] init];
  HKQuantityType *stepType = [HKQuantityType
      quantityTypeForIdentifier:HKQuantityTypeIdentifierStepCount];

  // از اول امروز تا الان
  NSCalendar *calendar = [NSCalendar currentCalendar];
  NSDate *startDate = [calendar startOfDayForDate:[NSDate date]];
  NSDate *endDate = [NSDate date];

  NSPredicate *predicate =
      [HKQuery predicateForSamplesWithStartDate:startDate
                                        endDate:endDate
                                        options:HKQueryOptionStrictStartDate];

  HKStatisticsQuery *query = [[HKStatisticsQuery alloc]
         initWithQuantityType:stepType
      quantitySamplePredicate:predicate
                      options:HKStatisticsOptionCumulativeSum
            completionHandler:^(HKStatisticsQuery *query, HKStatistics *result,
                                NSError *error) {
              dispatch_async(dispatch_get_main_queue(), ^{
                if (error) {
                  reject(@"query_failed",
                         error.localizedDescription ?: @"Failed to fetch steps",
                         error);
                  return;
                }

                HKQuantity *sum = [result sumQuantity];
                if (sum) {
                  double steps = [sum doubleValueForUnit:[HKUnit countUnit]];
                  resolve(@(steps));
                } else {
                  resolve(@(0));
                }
              });
            }];

  [healthStore executeQuery:query];
}

@end
