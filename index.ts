import 'react-native-gesture-handler';
import { registerRootComponent } from 'expo';
import { setupGlobalCrashHandler } from './src/utils/crashLogger';

import App from './App';

// Attach global crash interceptor at the earliest moment before any component mounts
setupGlobalCrashHandler();

// registerRootComponent calls AppRegistry.registerComponent('main', () => App);
registerRootComponent(App);
