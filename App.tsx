/**
 * TaskPulse - Main App Component
 * Gesture-driven, offline-first task management for iOS
 */

import React, { useEffect } from 'react';
import { StatusBar, useColorScheme } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { database, initializeDefaultData } from '@database/index';
import { notificationService } from '@services/notifications';
import { hapticService } from '@services/haptics';
import ErrorBoundary from '@components/common/ErrorBoundary';

// Screens
import SplashScreen from '@screens/splash/SplashScreen';
import HomeScreen from '@screens/home/HomeScreen';
import ListDetailScreen from '@screens/list-detail/ListDetailScreen';
import TaskDetailScreen from '@screens/task-detail/TaskDetailScreen';
import SettingsScreen from '@screens/settings/SettingsScreen';
import SearchScreen from '@screens/search/SearchScreen';
import OnboardingScreen from '@screens/onboarding/OnboardingScreen';
import PremiumScreen from '@screens/premium/PremiumScreen';

// Types
import type { RootStackParamList } from '@types/index';

const Stack = createStackNavigator<RootStackParamList>();

function App(): React.JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';

  useEffect(() => {
    // Initialize services and database
    const initializeApp = async () => {
      try {
        await initializeDefaultData();
        notificationService.initialize();
        hapticService.setEnabled(true);
      } catch (error) {
        console.error('Failed to initialize app:', error);
      }
    };

    initializeApp();
  }, []);

  return (
    <ErrorBoundary>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <SafeAreaProvider>
          <NavigationContainer>
            <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
            <Stack.Navigator
              initialRouteName="Splash"
              screenOptions={{
                headerShown: false,
                gestureEnabled: true,
                cardStyleInterpolator: ({ current: { progress } }) => ({
                  cardStyle: {
                    opacity: progress,
                  },
                }),
              }}>
              <Stack.Screen name="Splash" component={SplashScreen} />
              <Stack.Screen name="Onboarding" component={OnboardingScreen} />
              <Stack.Screen name="Home" component={HomeScreen} />
              <Stack.Screen name="ListDetail" component={ListDetailScreen} />
              <Stack.Screen name="TaskDetail" component={TaskDetailScreen} />
              <Stack.Screen name="Settings" component={SettingsScreen} />
              <Stack.Screen name="Search" component={SearchScreen} />
              <Stack.Screen name="Premium" component={PremiumScreen} />
            </Stack.Navigator>
          </NavigationContainer>
        </SafeAreaProvider>
      </GestureHandlerRootView>
    </ErrorBoundary>
  );
}

export default App;
