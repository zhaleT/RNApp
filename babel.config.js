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
          '~': './src'
        }
      }
    ],
    ['react-native-worklets-core/plugin'],
    ['react-native-reanimated/plugin', { processNestedWorklets: true, globals: ['__scanCodes'] }]
  ],
  env: {
    production: {
      plugins: ['transform-remove-console']
    }
  }
};
