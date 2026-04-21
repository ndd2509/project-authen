import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AuthProvider from './providers';
import MainAuthNavigator from './navigation/MainAuthNavigator';

const App = () => {
  return (
    <AuthProvider>
      {() => {
        return (
          <NavigationContainer>
            <MainAuthNavigator />
          </NavigationContainer>
        );
      }}
    </AuthProvider>
  );
};

export default App;
