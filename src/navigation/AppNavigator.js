import React from 'react';
import { Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SearchScreen from '../screens/SearchScreen';
import DetailScreen from '../screens/DetailScreen';
import SavedScreen from '../screens/SavedScreen';
import { colors } from '../theme/colors';

// Alt sekme ve ekran navigasyonlarını oluştur.
const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Ana ekranın alt sekmelerini tanımla.
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.blue,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: {
          backgroundColor: colors.white,
          borderTopColor: colors.border,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '800',
        },
      }}
    >
      {/* Şehir arama sekmesi */}
      <Tab.Screen
        name="Search"
        component={SearchScreen}
        options={{
          title: 'Şehirler',
          tabBarIcon: ({ color }) => (
            <Text style={{ color, fontSize: 25 }}>⌕</Text>
          ),
        }}
      />

      {/* Kaydedilen şehirler sekmesi */}
      <Tab.Screen
        name="Saved"
        component={SavedScreen}
        options={{
          title: 'Kaydedilenler',
          tabBarIcon: ({ color }) => (
            <Text style={{ color, fontSize: 23 }}>☆</Text>
          ),
        }}
      />
    </Tab.Navigator>
  );
}

// Uygulamanın ana navigasyon yapısı
export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerTintColor: colors.navy,
          headerStyle: { backgroundColor: colors.white },
          headerTitleStyle: { fontWeight: '800' },
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        {/* Ana ekran ve alt sekmeler */}
        <Stack.Screen
          name="Home"
          component={MainTabs}
          options={{ headerShown: false }}
        />

        {/* Seçilen şehrin adını detay ekranının başlığında göster */}
        <Stack.Screen
          name="Detail"
          component={DetailScreen}
          options={({ route }) => ({
            title: route.params?.city?.name || 'Rüzgâr tahmini',
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}