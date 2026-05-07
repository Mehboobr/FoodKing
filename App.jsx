import 'react-native-gesture-handler';
import React, { useState } from 'react';
import { StatusBar, StyleSheet, View, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import HomeScreen from './src/screens/HomeScreen';
import MenuScreen from './src/screens/MenuScreen';
import SearchScreen from './src/screens/SearchScreen';  //by copilot
import MyMcDScreen from './src/screens/MyMcDScreen';
import LoginScreen from './src/screens/LoginScreen'; // keep if you have this
import SearchScreen1 from './src/screens/SearchScreen1'; //by gemini
import SearchScreen2 from './src/screens/SearchScreen2'; //by chatgpt
import MenuScreen2 from './src/screens/MenuScreen2';
import MenuScreen1 from './src/screens/MenuScreen1';

const Tab = createBottomTabNavigator();

function MainTabs() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#F5A524',
        tabBarInactiveTintColor: '#8E8E93',
        tabBarStyle: {
          height: 72,
          paddingBottom: 8,
          paddingTop: 6,
          backgroundColor: '#ffffff',
          borderTopWidth: 1,
          borderTopColor: '#EFEFEF',
        },
        tabBarIcon: ({ color, size, focused }) => {
          let iconName = 'home-outline';
          if (route.name === 'Home') iconName = focused ? 'home' : 'home-outline';
          if (route.name === 'Menu') iconName = focused ? 'silverware-variant' : 'silverware-variant';
          if (route.name === 'Search') iconName = focused ? 'magnify' : 'magnify';
          if (route.name === 'MyMcD') iconName = focused ? 'menu' : 'menu';
          return <Icon name={iconName} size={26} color={color} />;
        },
        tabBarLabelStyle: { fontSize: 11, marginBottom: 4 },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      {/* <Tab.Screen name="Menu" component={MenuScreen} /> */}
       {/* <Tab.Screen name="Menu" component={MenuScreen1} /> */}
       <Tab.Screen name="Menu" component={MenuScreen2} />
      {/* <Tab.Screen name="Search" component={SearchScreen} /> */}
      {/* <Tab.Screen name="Search" component={SearchScreen1} /> */}
      <Tab.Screen name="Search" component={SearchScreen2} />
      <Tab.Screen name="MyMcD" component={MyMcDScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  const [isSignedIn, setIsSignedIn] = useState(false);
  const handleLogin = () => setIsSignedIn(true);
  const handleLogout = () => setIsSignedIn(false);

  return (
    <SafeAreaProvider style={styles.safeArea}>
      <NavigationContainer>
        <StatusBar 
          barStyle="light-content" 
          backgroundColor="#5E2B20"
          translucent={false}
        />
        <View style={styles.container}>
          {isSignedIn ? (
            <MainTabs />
          ) : (
            <LoginScreen onLogin={handleLogin} />
          )}
        </View>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#5E2B20',
  },
  container: { 
    flex: 1, 
    backgroundColor: '#5E2B20'
  },
});