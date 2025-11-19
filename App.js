import React, { useEffect, useState } from 'react';
import { NavigationContainer, createNavigationContainerRef } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Provider as PaperProvider } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StatusBar } from 'expo-status-bar';
import { View, ActivityIndicator, Text, Platform } from 'react-native';

// Platform-specific database imports
let initDatabase, seedDatabase;
if (Platform.OS === 'web') {
  const webDb = require('./src/db/database.web');
  initDatabase = webDb.initDatabase;
  seedDatabase = webDb.seedDatabase;
} else {
  const nativeDb = require('./src/db/database');
  initDatabase = nativeDb.initDatabase;
  seedDatabase = nativeDb.seedDatabase;
}

// Theme
import { theme, commonStyles, spacing } from './src/styles/theme';

// Auth Context
import { AuthContext } from './src/auth/context';

// Auth Screens
import LoginScreen from './src/auth/LoginScreen';
import RegisterScreen from './src/auth/RegisterScreen';

// Splash Screen
import SplashScreen from './src/screens/SplashScreen';

// User Screens
import HomeScreen from './src/screens/user/HomeScreen';

// Core Feature Screens
import ShopDetailsScreen from './src/screens/ShopDetailsScreen';
import BookServiceScreen from './src/screens/BookServiceScreen';
import MyJobsScreen from './src/screens/MyJobsScreen';
import ShopListScreen from './src/screens/ShopListScreen';
// Platform-specific MapViewScreen import
let MapViewScreen;
if (Platform.OS === 'web') {
  MapViewScreen = require('./src/screens/MapViewScreen.web').default;
} else {
  MapViewScreen = require('./src/screens/MapViewScreen').default;
}
import EmergencyServiceScreen from './src/screens/EmergencyServiceScreen';
import QRPaymentScreen from './src/screens/QRPaymentScreen';
import RatingReviewScreen from './src/screens/RatingReviewScreen';
import NotificationsScreen from './src/screens/NotificationsScreen';
import DirectChatScreen from './src/screens/DirectChatScreen';

// Role-specific Screens
import MechanicJobManagementScreen from './src/screens/MechanicJobManagementScreen';
import ShopOwnerDashboardScreen from './src/screens/ShopOwnerDashboardScreen';

// Legacy screens (to be updated)
import OwnerScreen from './src/screens/OwnerHomeScreen';
import MechanicScreen from './src/screens/MechanicHomeScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import ManageStaffScreen from './src/screens/ManageStaffScreen';
import ChatbotScreen from './src/screens/ChatbotScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();
export const navigationRef = createNavigationContainerRef();

// User Tab Navigation
  function UserTabs() {
    return (
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;

            if (route.name === 'Home') {
              iconName = 'home';
            } else if (route.name === 'Map') {
              iconName = 'map';
          } else if (route.name === 'MyBookings') {
              iconName = 'briefcase';
          } else if (route.name === 'Chat') {
            iconName = 'chatbubble-ellipses';
          } else if (route.name === 'Profile') {
              iconName = 'person-circle';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textSecondary,
        headerStyle: {
          backgroundColor: theme.colors.primary,
        },
        headerTintColor: theme.colors.surface,
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      })}
      >
        <Tab.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ title: 'VulcaFinder Mobile' }}
        />
        <Tab.Screen 
          name="Map" 
          component={MapViewScreen} 
          options={{ title: 'Find Services' }}
        />
        <Tab.Screen 
          name="Chat" 
          component={DirectChatScreen} 
          options={{ title: 'Messages' }}
        />
        <Tab.Screen 
          name="MyBookings" 
          component={MyJobsScreen} 
          options={{ title: 'My Bookings' }}
        />
        <Tab.Screen 
          name="Profile" 
          component={ProfileScreen} 
          options={{ title: 'Profile' }}
        />
      </Tab.Navigator>
    );
  }

// User Dashboard with Stack Navigation
function UserDashboard() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyle: { backgroundColor: theme.colors.background }
      }}
    >
      <Stack.Screen name="UserTabs" component={UserTabs} />
      <Stack.Screen name="ShopList" component={ShopListScreen} />
      <Stack.Screen name="ShopDetails" component={ShopDetailsScreen} />
      <Stack.Screen name="BookService" component={BookServiceScreen} />
      <Stack.Screen name="Emergency" component={EmergencyServiceScreen} />
      <Stack.Screen name="Payment" component={QRPaymentScreen} />
      <Stack.Screen name="Review" component={RatingReviewScreen} />
      <Stack.Screen name="Notifications" component={NotificationsScreen} />
      <Stack.Screen name="Chat" component={DirectChatScreen} />
    </Stack.Navigator>
  );
}

// Mechanic Dashboard Navigation
function MechanicDashboard() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyle: { backgroundColor: theme.colors.background }
      }}
    >
      <Stack.Screen name="MechanicTabs" component={MechanicTabs} />
      <Stack.Screen name="Chat" component={DirectChatScreen} />
      <Stack.Screen name="Notifications" component={NotificationsScreen} />
    </Stack.Navigator>
  );
}

// Mechanic Tab Navigation
function MechanicTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Jobs') {
            iconName = 'construct';
          } else if (route.name === 'Chat') {
            iconName = 'chatbubble-ellipses';
          } else if (route.name === 'Profile') {
            iconName = 'person-circle';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textSecondary,
        headerStyle: {
          backgroundColor: theme.colors.primary,
        },
        headerTintColor: theme.colors.surface,
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      })}
    >
      <Tab.Screen 
        name="Jobs" 
        component={MechanicJobManagementScreen} 
        options={{ title: 'Job Management' }}
      />
      <Tab.Screen 
        name="Chat" 
        component={DirectChatScreen} 
        options={{ title: 'Messages' }}
      />
      <Tab.Screen 
        name="Profile" 
        component={ProfileScreen} 
        options={{ title: 'Profile' }}
      />
    </Tab.Navigator>
  );
}

// Owner Dashboard Navigation
function OwnerDashboard() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyle: { backgroundColor: theme.colors.background }
      }}
    >
      <Stack.Screen name="OwnerTabs" component={OwnerTabs} />
      <Stack.Screen name="Chat" component={DirectChatScreen} />
      <Stack.Screen name="Notifications" component={NotificationsScreen} />
    </Stack.Navigator>
  );
}

// Owner Tab Navigation
function OwnerTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Dashboard') {
            iconName = 'stats-chart';
          } else if (route.name === 'Staff') {
            iconName = 'people';
          } else if (route.name === 'Chat') {
            iconName = 'chatbubble-ellipses';
          } else if (route.name === 'Profile') {
            iconName = 'person-circle';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textSecondary,
        headerStyle: {
          backgroundColor: theme.colors.primary,
        },
        headerTintColor: theme.colors.surface,
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      })}
    >
      <Tab.Screen 
        name="Dashboard" 
        component={ShopOwnerDashboardScreen} 
        options={{ title: 'Shop Dashboard' }}
      />
      <Tab.Screen 
        name="Staff" 
        component={ManageStaffScreen} 
        options={{ title: 'Manage Staff' }}
      />
      <Tab.Screen 
        name="Chat" 
        component={DirectChatScreen} 
        options={{ title: 'Messages' }}
      />
      <Tab.Screen 
        name="Profile" 
        component={ProfileScreen} 
        options={{ title: 'Profile' }}
      />
    </Tab.Navigator>
  );
}

// Loading Screen Component
function LoadingScreen() {
  return (
    <View style={[commonStyles.centeredContainer, { backgroundColor: theme.colors.primary }]}>
      <ActivityIndicator size="large" color={theme.colors.surface} />
      <Text style={{ marginTop: spacing.md, color: theme.colors.surface, fontSize: 16 }}>
        Starting VulcaFinder Mobile...
      </Text>
    </View>
  );
}

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState(null);

  useEffect(() => {
    initializeApp();
  }, []);

  const initializeApp = async () => {
    try {
      // Initialize database
      console.log('Initializing VulcaFinder Mobile database...');
      await initDatabase();
      
      // Check if database needs seeding (for demo purposes)
      try {
        await seedDatabase();
        console.log('Demo data seeded successfully');
      } catch (seedError) {
        // Likely means data already exists, which is fine
        console.log('Demo data already exists or seeding skipped');
      }

      // Check authentication status
      const loggedIn = await AsyncStorage.getItem('isLoggedIn');
      const role = await AsyncStorage.getItem('userRole');
      
      if (loggedIn === 'true' && role) {
        setIsLoggedIn(true);
        setUserRole(role);
        console.log('User authenticated as:', role);
      }
    } catch (error) {
      console.error('App initialization error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await AsyncStorage.multiRemove(['isLoggedIn', 'userRole', 'user', 'selectedRole']);
    } catch {}
    setIsLoggedIn(false);
    setUserRole(null);
    try {
      if (navigationRef.isReady()) {
        navigationRef.resetRoot({ index: 0, routes: [{ name: 'Login' }] });
      }
    } catch {}
  };

  useEffect(() => {
    try {
      if (!isLoggedIn && navigationRef.isReady()) {
        navigationRef.resetRoot({ index: 0, routes: [{ name: 'Login' }] });
      }
    } catch {}
  }, [isLoggedIn]);

  // Show splash screen first
  if (showSplash) {
    return (
      <PaperProvider theme={theme}>
        <SplashScreen 
          onDone={() => setShowSplash(false)}
          duration={3500}
        />
      </PaperProvider>
    );
  }

  // Show loading screen during app initialization
  if (isLoading) {
    return (
      <PaperProvider theme={theme}>
        <LoadingScreen />
      </PaperProvider>
    );
  }

  return (
    <PaperProvider theme={theme}>
      <StatusBar style="light" backgroundColor={theme.colors.primary} />
      <AuthContext.Provider
        value={{
          isAuthed: isLoggedIn,
          setIsAuthed: async (flag) => {
            if (!flag) {
              await handleSignOut();
            } else {
              setIsLoggedIn(true);
            }
          },
          userRole,
          setUserRole: async (role) => {
            setUserRole(role);
            try {
              await AsyncStorage.setItem('userRole', role || '');
            } catch {}
          },
          logout: async () => {
            await handleSignOut();
          },
        }}
      >
        <NavigationContainer ref={navigationRef}>
          <Stack.Navigator 
            screenOptions={{ 
              headerShown: false,
              cardStyle: { backgroundColor: theme.colors.background }
            }}
          >
            {isLoggedIn ? (
            // Authenticated screens based on user role
            <>
              {userRole === 'user' && (
                <Stack.Screen name="UserDashboard" component={UserDashboard} />
              )}
              {userRole === 'mechanic' && (
                <Stack.Screen name="MechanicDashboard" component={MechanicDashboard} />
              )}
              {userRole === 'owner' && (
                <Stack.Screen name="OwnerDashboard" component={OwnerDashboard} />
              )}
            </>
          ) : (
            // Authentication screens
            <>
              <Stack.Screen name="Login" component={LoginScreen} />
              <Stack.Screen name="Register" component={RegisterScreen} />
            </>
          )}
          </Stack.Navigator>
        </NavigationContainer>
      </AuthContext.Provider>
    </PaperProvider>
  );
}

export default App;
