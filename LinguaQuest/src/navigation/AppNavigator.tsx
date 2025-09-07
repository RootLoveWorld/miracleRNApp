import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { useDataAccess } from '../hooks/useDataAccess';

// Import screens
import HomeDashboardScreen from '../screens/dashboard/HomeDashboardScreen';
import CourseSelectionScreen from '../screens/courses/CourseSelectionScreen';
import LessonScreen from '../screens/courses/LessonScreen';
import ExerciseScreen from '../screens/courses/ExerciseScreen';
import ResultsScreen from '../screens/courses/ResultsScreen';
import DictionaryScreen from '../screens/vocabulary/DictionaryScreen';
import VocabularyListScreen from '../screens/vocabulary/VocabularyListScreen';
import WordDetailScreen from '../screens/vocabulary/WordDetailScreen';
import GrammarTopicsScreen from '../screens/grammar/GrammarTopicsScreen';
import GrammarLessonScreen from '../screens/grammar/GrammarLessonScreen';
import ProgressDashboardScreen from '../screens/progress/ProgressDashboardScreen';
import DetailedStatisticsScreen from '../screens/progress/DetailedStatisticsScreen';
import AchievementsScreen from '../screens/progress/AchievementsScreen';
import UserProfileScreen from '../screens/profile/UserProfileScreen';
import SettingsScreen from '../screens/profile/SettingsScreen';
import AccountManagementScreen from '../screens/profile/AccountManagementScreen';
import FriendsScreen from '../screens/social/FriendsScreen';
import CommunityScreen from '../screens/social/CommunityScreen';
import SubscriptionPlansScreen from '../screens/premium/SubscriptionPlansScreen';
import PremiumContentScreen from '../screens/premium/PremiumContentScreen';
import SyncStatusScreen from '../screens/sync/SyncStatusScreen';
import OfflineModeScreen from '../screens/sync/OfflineModeScreen';

// Import auth screens
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';
import ForgotPasswordScreen from '../screens/auth/ForgotPasswordScreen';

// Import onboarding screens
import WelcomeScreen from '../screens/onboarding/WelcomeScreen';
import LanguageSelectionScreen from '../screens/onboarding/LanguageSelectionScreen';
import ProficiencyAssessmentScreen from '../screens/onboarding/ProficiencyAssessmentScreen';
import LearningGoalsScreen from '../screens/onboarding/LearningGoalsScreen';

// Create navigators
const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();
const AuthStack = createStackNavigator();
const OnboardingStack = createStackNavigator();
const MainTabStack = createStackNavigator();

// Auth Navigator
const AuthNavigator = () => (
  <AuthStack.Navigator screenOptions={{ headerShown: false }}>
    <AuthStack.Screen name="Login" component={LoginScreen} />
    <AuthStack.Screen name="Register" component={RegisterScreen} />
    <AuthStack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
  </AuthStack.Navigator>
);

// Onboarding Navigator
const OnboardingNavigator = () => (
  <OnboardingStack.Navigator screenOptions={{ headerShown: false }}>
    <OnboardingStack.Screen name="Welcome" component={WelcomeScreen} />
    <OnboardingStack.Screen name="LanguageSelection" component={LanguageSelectionScreen} />
    <OnboardingStack.Screen name="ProficiencyAssessment" component={ProficiencyAssessmentScreen} />
    <OnboardingStack.Screen name="LearningGoals" component={LearningGoalsScreen} />
  </OnboardingStack.Navigator>
);

// Home Stack
const HomeStack = () => (
  <MainTabStack.Navigator>
    <MainTabStack.Screen 
      name="HomeDashboard" 
      component={HomeDashboardScreen} 
      options={{ title: 'Home' }}
    />
  </MainTabStack.Navigator>
);

// Courses Stack
const CoursesStack = () => (
  <MainTabStack.Navigator>
    <MainTabStack.Screen 
      name="CourseSelection" 
      component={CourseSelectionScreen} 
      options={{ title: 'Courses' }}
    />
    <MainTabStack.Screen 
      name="Lesson" 
      component={LessonScreen} 
      options={{ title: 'Lesson' }}
    />
    <MainTabStack.Screen 
      name="Exercise" 
      component={ExerciseScreen} 
      options={{ title: 'Exercise' }}
    />
    <MainTabStack.Screen 
      name="Results" 
      component={ResultsScreen} 
      options={{ title: 'Results' }}
    />
  </MainTabStack.Navigator>
);

// Vocabulary Stack
const VocabularyStack = () => (
  <MainTabStack.Navigator>
    <MainTabStack.Screen 
      name="Dictionary" 
      component={DictionaryScreen} 
      options={{ title: 'Dictionary' }}
    />
    <MainTabStack.Screen 
      name="VocabularyList" 
      component={VocabularyListScreen} 
      options={{ title: 'My Vocabulary' }}
    />
    <MainTabStack.Screen 
      name="WordDetail" 
      component={WordDetailScreen} 
      options={{ title: 'Word Detail' }}
    />
  </MainTabStack.Navigator>
);

// Grammar Stack
const GrammarStack = () => (
  <MainTabStack.Navigator>
    <MainTabStack.Screen 
      name="GrammarTopics" 
      component={GrammarTopicsScreen} 
      options={{ title: 'Grammar' }}
    />
    <MainTabStack.Screen 
      name="GrammarLesson" 
      component={GrammarLessonScreen} 
      options={{ title: 'Grammar Lesson' }}
    />
  </MainTabStack.Navigator>
);

// Progress Stack
const ProgressStack = () => (
  <MainTabStack.Navigator>
    <MainTabStack.Screen 
      name="ProgressDashboard" 
      component={ProgressDashboardScreen} 
      options={{ title: 'Progress' }}
    />
    <MainTabStack.Screen 
      name="DetailedStatistics" 
      component={DetailedStatisticsScreen} 
      options={{ title: 'Detailed Statistics' }}
    />
    <MainTabStack.Screen 
      name="Achievements" 
      component={AchievementsScreen} 
      options={{ title: 'Achievements' }}
    />
  </MainTabStack.Navigator>
);

// Profile Stack
const ProfileStack = () => (
  <MainTabStack.Navigator>
    <MainTabStack.Screen 
      name="UserProfile" 
      component={UserProfileScreen} 
      options={{ title: 'Profile' }}
    />
    <MainTabStack.Screen 
      name="Settings" 
      component={SettingsScreen} 
      options={{ title: 'Settings' }}
    />
    <MainTabStack.Screen 
      name="AccountManagement" 
      component={AccountManagementScreen} 
      options={{ title: 'Account Management' }}
    />
    <MainTabStack.Screen 
      name="SubscriptionPlans" 
      component={SubscriptionPlansScreen} 
      options={{ title: 'Subscription Plans' }}
    />
    <MainTabStack.Screen 
      name="PremiumContent" 
      component={PremiumContentScreen} 
      options={{ title: 'Premium Content' }}
    />
    <MainTabStack.Screen 
      name="SyncStatus" 
      component={SyncStatusScreen} 
      options={{ title: 'Sync Status' }}
    />
    <MainTabStack.Screen 
      name="OfflineMode" 
      component={OfflineModeScreen} 
      options={{ title: 'Offline Mode' }}
    />
  </MainTabStack.Navigator>
);

// Social Stack
const SocialStack = () => (
  <MainTabStack.Navigator>
    <MainTabStack.Screen 
      name="Friends" 
      component={FriendsScreen} 
      options={{ title: 'Friends' }}
    />
    <MainTabStack.Screen 
      name="Community" 
      component={CommunityScreen} 
      options={{ title: 'Community' }}
    />
  </MainTabStack.Navigator>
);

// Main Tab Navigator
const MainTabNavigator = () => (
  <Tab.Navigator
    screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: '#4e65f0',
      tabBarInactiveTintColor: '#999',
    }}
  >
    <Tab.Screen 
      name="HomeTab" 
      component={HomeStack} 
      options={{ 
        title: 'Home',
        tabBarIcon: ({ color, size }) => (
          <Text style={{ fontSize: size, color }}>🏠</Text>
        ),
      }}
    />
    <Tab.Screen 
      name="CoursesTab" 
      component={CoursesStack} 
      options={{ 
        title: 'Courses',
        tabBarIcon: ({ color, size }) => (
          <Text style={{ fontSize: size, color }}>📚</Text>
        ),
      }}
    />
    <Tab.Screen 
      name="VocabularyTab" 
      component={VocabularyStack} 
      options={{ 
        title: 'Vocabulary',
        tabBarIcon: ({ color, size }) => (
          <Text style={{ fontSize: size, color }}>📖</Text>
        ),
      }}
    />
    <Tab.Screen 
      name="GrammarTab" 
      component={GrammarStack} 
      options={{ 
        title: 'Grammar',
        tabBarIcon: ({ color, size }) => (
          <Text style={{ fontSize: size, color }}>✍️</Text>
        ),
      }}
    />
    <Tab.Screen 
      name="ProgressTab" 
      component={ProgressStack} 
      options={{ 
        title: 'Progress',
        tabBarIcon: ({ color, size }) => (
          <Text style={{ fontSize: size, color }}>📊</Text>
        ),
      }}
    />
    <Tab.Screen 
      name="SocialTab" 
      component={SocialStack} 
      options={{ 
        title: 'Social',
        tabBarIcon: ({ color, size }) => (
          <Text style={{ fontSize: size, color }}>👥</Text>
        ),
      }}
    />
    <Tab.Screen 
      name="ProfileTab" 
      component={ProfileStack} 
      options={{ 
        title: 'Profile',
        tabBarIcon: ({ color, size }) => (
          <Text style={{ fontSize: size, color }}>👤</Text>
        ),
      }}
    />
  </Tab.Navigator>
);

// Main App Navigator
const AppNavigator = () => {
  const { getAuthState, getUserProfile } = useDataAccess();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isOnboardingComplete, setIsOnboardingComplete] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuthState();
  }, []);

  const checkAuthState = async () => {
    try {
      const authState = await getAuthState();
      const userProfile = await getUserProfile();
      
      setIsAuthenticated(!!authState?.isLoggedIn);
      setIsOnboardingComplete(!!userProfile);
    } catch (error) {
      console.error('Error checking auth state:', error);
      setIsAuthenticated(false);
      setIsOnboardingComplete(false);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return null; // Or a loading spinner
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {isAuthenticated ? (
          <>
            {isOnboardingComplete ? (
              <Stack.Screen name="MainApp" component={MainTabNavigator} />
            ) : (
              <Stack.Screen name="Onboarding" component={OnboardingNavigator} />
            )}
          </>
        ) : (
          <Stack.Screen name="Auth" component={AuthNavigator} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;