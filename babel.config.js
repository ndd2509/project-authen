module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./src'],
        alias: {
          '@src': './src',
          '@navigation': './src/navigation',
          '@screens': './src/screens',
          '@components': './src/components',
          '@providers': './src/providers',
        },
      },
    ],
    '@callstack/repack/babel',
    'react-native-reanimated/plugin',
  ],
};
