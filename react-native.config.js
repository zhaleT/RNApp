module.exports = {
    assets: ['./src/assets/font'],
    dependencies: {
        '@scottjgilroy/react-native-vision-camera-v4-pose-detection': {
            platforms: {
                android: null, // disable Android platform auto linking
                ios: null, // disable iOS platform auto linking
            },
        },
    },
}