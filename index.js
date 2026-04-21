/**
 * @format
 */

import { AppRegistry, Text, TextInput } from 'react-native';
import App from './src/App';
import { name as appName } from './app.json';

if (__DEV__) {
  // 👇 HMR client từ Re.Pack
  require('@callstack/repack/client');
}

// Disable font scaling on iOS to prevent layout issues
Text.defaultProps = Text.defaultProps || {};
Text.defaultProps.allowFontScaling = false;
TextInput.defaultProps = TextInput.defaultProps || {};
TextInput.defaultProps.allowFontScaling = false;

AppRegistry.registerComponent(appName, () => App);

// 👇 Thêm HMR cho mini app
if (module.hot) {
  module.hot.accept('./src/App', () => {
    AppRegistry.registerComponent(appName, () => App);
  });
}
