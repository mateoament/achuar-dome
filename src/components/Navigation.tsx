import React from 'react';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { View, Text, StyleSheet } from 'react-native';

// These are placeholder screens for your three tabs
const MapScreen = () => (
  <View style={styles.screen}><Text>Map Screen (Left)</Text></View>
);

const GalleryScreen = () => (
  <View style={styles.screen}><Text>Gallery Screen (Middle)</Text></View>
);

const ChatScreen = () => (
  <View style={styles.screen}><Text>Chat Screen (Right)</Text></View>
);

const Tab = createMaterialTopTabNavigator();

export default function Navigation() {
  return (
    <Tab.Navigator
      initialRouteName="Gallery" // Starts in the middle like Snapchat
      screenOptions={{
        tabBarShowLabel: true,
        tabBarStyle: { backgroundColor: '#fff' },
      }}
    >
      <Tab.Screen name="Map" component={MapScreen} />
      <Tab.Screen name="Gallery" component={GalleryScreen} />
      <Tab.Screen name="Chat" component={ChatScreen} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
