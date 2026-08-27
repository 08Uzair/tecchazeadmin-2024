import { Platform, StatusBar, View } from 'react-native';
import { useEffect, useState } from 'react';
import { SafeArea } from './safe-area';
import { ToastProvider } from '../design/Toast';
import { AuthGate } from '../../app/auth/firebase/auth-gate';
import { NavigationProvider } from './navigation';
import Constants from 'expo-constants';
import { Provider as RootProvider } from 'react-redux';
import { thunk } from 'redux-thunk';
import rootReducer from '../redux/reducers';
import { createStore, applyMiddleware, compose } from 'redux';

export function Provider({ children }: { children: React.ReactNode }) {
  const [statusBarHeight, setStatusBarHeight] = useState(0);
  const [isNavigationOpen, setNavigationOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const store = createStore(rootReducer, compose(applyMiddleware(thunk)));

  useEffect(() => {
    console.log('Platform.OS:', Platform.OS);

    if (Platform.OS === 'ios') {
      setStatusBarHeight(Constants.statusBarHeight || 0);
    }

    // Fetch auth status from localStorage
    if (typeof window !== 'undefined' && window.localStorage) {
      const authStatus = Number(localStorage.getItem('authStatus')); 
      console.log(authStatus, 'this is local status');

      if (authStatus === 200) {
        setIsAuthenticated(true);
      }
    }
  }, []);

  return (
    <RootProvider store={store}>
      <NavigationProvider>
        <SafeArea style={{ paddingTop: statusBarHeight }}>
          <StatusBar barStyle="dark-content" />
          <ToastProvider>
            {isAuthenticated ? children : <AuthGate>{children}</AuthGate>}
          </ToastProvider>
        </SafeArea>
      </NavigationProvider>
    </RootProvider>
  );
}
