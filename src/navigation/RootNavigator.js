// App navigation: bottom tabs (Home / Search / Library) wrapped in a stack
// that also hosts the modal Player and the Collection screen. The MiniPlayer
// floats above the tab bar on every tab.
import React from 'react';
import { View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import ScreenContainer from '../components/ScreenContainer';
import MiniPlayer, { MINI_PLAYER_HEIGHT } from '../components/MiniPlayer';
import HomeScreen from '../screens/HomeScreen';
import SearchScreen from '../screens/SearchScreen';
import LibraryScreen from '../screens/LibraryScreen';
import PlayerScreen from '../screens/PlayerScreen';
import CollectionScreen from '../screens/CollectionScreen';
import { colors, spacing } from '../theme';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const TAB_BAR_HEIGHT = 58;

const ICONS = {
  Home: ['home', 'home-outline'],
  Search: ['search', 'search-outline'],
  Library: ['library', 'library-outline'],
};

// Wrap each tab screen so it gets the shared gradient background.
const withContainer = (Component) => (props) =>
  (
    <ScreenContainer>
      <Component {...props} />
    </ScreenContainer>
  );

function MainTabs() {
  const insets = useSafeAreaInsets();
  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: colors.neon,
          tabBarInactiveTintColor: colors.textFaint,
          tabBarStyle: {
            position: 'absolute',
            backgroundColor: colors.bgElevated,
            borderTopColor: colors.border,
            borderTopWidth: 1,
            height: TAB_BAR_HEIGHT + insets.bottom,
            paddingBottom: insets.bottom,
            paddingTop: spacing.sm,
          },
          tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
          tabBarIcon: ({ color, size, focused }) => {
            const [active, inactive] = ICONS[route.name];
            return (
              <Ionicons name={focused ? active : inactive} size={size} color={color} />
            );
          },
        })}
      >
        <Tab.Screen name="Home" component={withContainer(HomeScreen)} />
        <Tab.Screen name="Search" component={withContainer(SearchScreen)} />
        <Tab.Screen name="Library" component={withContainer(LibraryScreen)} />
      </Tab.Navigator>

      {/* Floats just above the tab bar */}
      <MiniPlayer bottomOffset={TAB_BAR_HEIGHT + insets.bottom + spacing.xs} />
    </View>
  );
}

export default function RootNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg } }}>
      <Stack.Screen name="Main" component={MainTabs} />
      <Stack.Screen
        name="Collection"
        component={CollectionScreen}
        options={{ presentation: 'card', animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="Player"
        component={PlayerScreen}
        options={{ presentation: 'modal', animation: 'slide_from_bottom' }}
      />
    </Stack.Navigator>
  );
}
