package com.liftlogic;

import android.content.Context;
import android.hardware.Sensor;
import android.hardware.SensorEvent;
import android.hardware.SensorEventListener;
import android.hardware.SensorManager;
import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;

public class StepCounterModule extends ReactContextBaseJavaModule implements SensorEventListener {
    private SensorManager sensorManager;
    private Sensor stepCounterSensor;
    private int totalSteps = 0;
    private int initialSteps = -1;

    public StepCounterModule(ReactApplicationContext reactContext) {
        super(reactContext);
        sensorManager = (SensorManager) reactContext.getSystemService(Context.SENSOR_SERVICE);
        stepCounterSensor = sensorManager.getDefaultSensor(Sensor.TYPE_STEP_COUNTER);
    }

    @Override
    public String getName() {
        return "StepCounter";
    }

    @ReactMethod
    public void isAvailable(Promise promise) {
        promise.resolve(stepCounterSensor != null);
    }

    @ReactMethod
    public void startStepCounter(Promise promise) {
        if (stepCounterSensor != null) {
            sensorManager.registerListener(this, stepCounterSensor, SensorManager.SENSOR_DELAY_NORMAL);
            promise.resolve(true);
        } else {
            promise.reject("UNAVAILABLE", "Step counter sensor not available");
        }
    }

    @ReactMethod
    public void stopStepCounter(Promise promise) {
        sensorManager.unregisterListener(this);
        promise.resolve(true);
    }

    @ReactMethod
    public void getStepCount(Promise promise) {
        if (initialSteps == -1) {
            promise.resolve(0);
        } else {
            promise.resolve(totalSteps - initialSteps);
        }
    }

    @Override
    public void onSensorChanged(SensorEvent event) {
        if (event.sensor.getType() == Sensor.TYPE_STEP_COUNTER) {
            totalSteps = (int) event.values[0];
            if (initialSteps == -1) {
                initialSteps = totalSteps;
            }
        }
    }

    @Override
    public void onAccuracyChanged(Sensor sensor, int accuracy) {
        // Not needed
    }
}
