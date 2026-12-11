import React, { useEffect, useState, useCallback } from 'react';
import { Provider as PaperProvider } from 'react-native-paper';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StatusBar } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { createTheme, themeTokens } from './src/theme';
import { useAuthStore } from './src/stores/authStore';
import { useThemeStore } from './src/stores/themeStore';

// Screens
import LoginScreen from './src/screens/auth/LoginScreen';
import OTPVerificationScreen from './src/screens/auth/OTPVerificationScreen';
import PINSetupScreen from './src/screens/auth/PINSetupScreen';
import TestsListScreen from './src/screens/tests/TestsListScreen';
import TestDetailScreen from './src/screens/tests/TestDetailScreen';
import TestTakingScreen from './src/screens/tests/TestTakingScreen';
import TestResultScreen from './src/screens/tests/TestResultScreen';
import PracticeListScreen from './src/screens/practice/PracticeListScreen';
import PracticeDetailScreen from './src/screens/practice/PracticeDetailScreen';
import PracticeTakingScreen from './src/screens/practice/PracticeTakingScreen';
import PYQSubjectsScreen from './src/screens/pyq/PYQSubjectsScreen';
import PYQTopicsScreen from './src/screens/pyq/PYQTopicsScreen';
import PYQPapersScreen from './src/screens/pyq/PYQPapersScreen';
import PYQTakingScreen from './src/screens/pyq/PYQTakingScreen';
import AnalysisDashboardScreen from './src/screens/analysis/AnalysisDashboardScreen';
import TestAnalysisScreen from './src/screens/analysis/TestAnalysisScreen';
import SubjectAnalysisScreen from './src/screens/analysis/SubjectAnalysisScreen';
import PerformanceInsightsScreen from './src/screens/analysis/PerformanceInsightsScreen';
import ProfileHomeScreen from './src/screens/profile/ProfileHomeScreen';
import MyScheduleScreen from './src/screens/profile/MyScheduleScreen';
import MyNotesScreen from './src/screens/profile/MyNotesScreen';
import DoubtsScreen from './src/screens/profile/DoubtsScreen';
import ReferralScreen from './src/screens/profile/ReferralScreen';
import SettingsScreen from './src/screens/profile/SettingsScreen';
import HandbookScreen from './src/screens/profile/HandbookScreen';

// Navigation types
import { RootStackParamList, MainTabParamList, TestsStackParamList, PracticeStackParamList, PYQStackParamList, AnalysisStackParamList, ProfileStackParamList } from './src/navigation/types';

const RootStack = createNativeStackNavigator<RootStackParamList>();
const MainTabs = createBottomTabNavigator<MainTabParamList>();
const TestsStack = createNativeStackNavigator<TestsStackParamList>();
const PracticeStack = createNativeStackNavigator<PracticeStackParamList>();
const PYQStack = createNativeStackNavigator<PYQStackParamList>();
const AnalysisStack = createNativeStackNavigator<AnalysisStackParamList>();
const ProfileStack = createNativeStackNavigator<ProfileStackParamList>();

// Tab icons
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const TabIcons = {
  Tests: 'test-tube',
  Practice: 'book-open-variant',
  PYQ: 'clock-history',
  Analysis: 'chart-line',
  Profile: 'account-circle',
};

function TestsNavigator() {
  return (
    <TestsStack.Navigator screenOptions={{ headerShown: false }}>
      <TestsStack.Screen name="TestsList" component={TestsListScreen} />
      <TestsStack.Screen name="TestDetail" component={TestDetailScreen} />
      <TestsStack.Screen name="TestTaking" component={TestTakingScreen} />
      <TestsStack.Screen name="TestResult" component={TestResultScreen} />
    </TestsStack.Navigator>
  );
}

function PracticeNavigator() {
  return (
    <PracticeStack.Navigator screenOptions={{ headerShown: false }}>
      <PracticeStack.Screen name="PracticeList" component={PracticeListScreen} />
      <PracticeStack.Screen name="PracticeDetail" component={PracticeDetailScreen} />
      <PracticeStack.Screen name="PracticeTaking" component={PracticeTakingScreen} />
    </PracticeStack.Navigator>
  );
}

function PYQNavigator() {
  return (
    <PYQStack.Navigator screenOptions={{ headerShown: false }}>
      <PYQStack.Screen name="PYQSubjects" component={PYQSubjectsScreen} />
      <PYQStack.Screen name="PYQTopics" component={PYQTopicsScreen} />
      <PYQStack.Screen name="PYQPapers" component={PYQPapersScreen} />
      <PYQStack.Screen name="PYQTaking" component={PYQTakingScreen} />
    </PYQStack.Navigator>
  );
}

function AnalysisNavigator() {
  return (
    <AnalysisStack.Navigator screenOptions={{ headerShown: false }}>
      <AnalysisStack.Screen name="AnalysisDashboard" component={AnalysisDashboardScreen} />
      <AnalysisStack.Screen name="TestAnalysis" component={TestAnalysisScreen} />
      <AnalysisStack.Screen name="SubjectAnalysis" component={SubjectAnalysisScreen} />
      <AnalysisStack.Screen name="PerformanceInsights" component={PerformanceInsightsScreen} />
    </AnalysisStack.Navigator>
  );
}

function ProfileNavigator() {
  return (
    <ProfileStack.Navigator screenOptions={{ headerShown: false }}>
      <ProfileStack.Screen name="ProfileHome" component={ProfileHomeScreen} />
      <ProfileStack.Screen name="MySchedule" component={MyScheduleScreen} />
      <ProfileStack.Screen name="MyNotes" component={MyNotesScreen} />
      <ProfileStack.Screen name="Doubts" component={DoubtsScreen} />
      <ProfileStack.Screen name="Referral" component={ReferralScreen} />
      <ProfileStack.Screen name="Settings" component={SettingsScreen} />
      <ProfileStack.Screen name="Handbook" component={HandbookScreen} />
    </ProfileStack.Navigator>
  );
}

function MainTabNavigator() {
  const { colors } = useThemeStore();
  const insets = useSafeAreaInsets();

  return (
    <MainTabs.Navigator
      screenOptions={({ route }) => ({
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopWidth: 1,
          borderTopColor: colors.outlineVariant,
          paddingBottom: insets.bottom + 8,
          height: 64 + insets.bottom,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '500',
        },
        tabBarIconStyle: { marginBottom: 2 },
      })}
    >
      <MainTabs.Screen
        name="Tests"
        component={TestsNavigator}
        options={{
          tabBarLabel: 'Tests',
          tabBarIcon: ({ focused, color, size }) => (
            <MaterialCommunityIcons name={TabIcons.Tests} size={size} color={color} />
          ),
        }}
      />
      <MainTabs.Screen
        name="Practice"
        component={PracticeNavigator}
        options={{
          tabBarLabel: 'Practice',
          tabBarIcon: ({ focused, color, size }) => (
            <MaterialCommunityIcons name={TabIcons.Practice} size={size} color={color} />
          ),
        }}
      />
      <MainTabs.Screen
        name="PYQ"
        component={PYQNavigator}
        options={{
          tabBarLabel: 'PYQ',
          tabBarIcon: ({ focused, color, size }) => (
            <MaterialCommunityIcons name={TabIcons.PYQ} size={size} color={color} />
          ),
        }}
      />
      <MainTabs.Screen
        name="Analysis"
        component={AnalysisNavigator}
        options={{
          tabBarLabel: 'Analysis',
          tabBarIcon: ({ focused, color, size }) => (
            <MaterialCommunityIcons name={TabIcons.Analysis} size={size} color={color} />
          ),
        }}
      />
      <MainTabs.Screen
        name="Profile"
        component={ProfileNavigator}
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: ({ focused, color, size }) => (
            <MaterialCommunityIcons name={TabIcons.Profile} size={size} color={color} />
          ),
        }}
      />
    </MainTabs.Navigator>
  );
}

export default function App() {
  const { isDark } = useThemeStore();
  const { isAuthenticated, checkAuth, isLoading } = useAuthStore();
  const theme = createTheme(isDark);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  if (isLoading) {
    return null;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <PaperProvider theme={theme}>
        <NavigationContainer>
          <StatusBar
            barStyle={isDark ? 'light-content' : 'dark-content'}
            backgroundColor={isDark ? themeTokens.dark.background : themeTokens.light.background}
            translucent
          />
          <RootStack.Navigator
            screenOptions={{
              headerShown: false,
              animation: 'slide_from_right',
              cardStyle: { backgroundColor: theme.colors.background },
            }}
          >
            {isAuthenticated ? (
              <RootStack.Screen name="MainTabs" component={MainTabNavigator} />
            ) : (
              <>
                <RootStack.Screen name="Login" component={LoginScreen} />
                <RootStack.Screen name="OTPVerification" component={OTPVerificationScreen} />
                <RootStack.Screen name="PINSetup" component={PINSetupScreen} />
              </>
            )}
          </RootStack.Navigator>
        </NavigationContainer>
      </PaperProvider>
    </GestureHandlerRootView>
  );
}