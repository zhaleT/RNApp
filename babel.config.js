module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        extensions: [
          '.js',
          '.jsx',
          '.ts',
          '.tsx',
          '.android.js',
          '.android.tsx',
          '.ios.js',
          '.ios.tsx'
        ],
        root: ['.'],
        alias: {
          '~': './src',
        }
      }
    ],
    'react-native-worklets-core/plugin', // ✅ باید اول باشد
    'react-native-reanimated/plugin',     // ✅ بعد از worklets
  ],
  env: {
    production: {
      plugins: [
        // حذف console فقط برای non-worklet files
        ['transform-remove-console', {
          exclude: ['error', 'warn', 'worklet']
        }]
      ]
    }
  }
};
