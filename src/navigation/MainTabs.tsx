import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';

import CameraScreen from '../screens/CameraScreen';
import GalleryScreen from '../screens/GalleryScreen';
import SensorsScreen from '../screens/SensorsScreen';

const Tab = createBottomTabNavigator();

// دالة ثابتة لتوليد tabBarIcon لكل تاب
const getTabBarIcon = (routeName: string) => {
  return ({ color, size }: { color: string; size: number }) => {
    switch (routeName) {
      case 'Camera':
        return <Ionicons name="camera" size={size} color={color} />;
      case 'Gallery':
        return <Ionicons name="images" size={size} color={color} />;
      case 'Slideshow':
        return <Ionicons name="play-circle" size={size} color={color} />;
      default:
        return <Ionicons name="ellipse" size={size} color={color} />;
    }
  };
};

export default function MainTabs() {
  return (
    <Tab.Navigator
      initialRouteName="Camera"
      screenOptions={{
        tabBarActiveTintColor: 'tomato',
        tabBarInactiveTintColor: 'gray',
        headerShown: false,
        tabBarLabelStyle: { fontSize: 12, fontWeight: '600' },
      }}
    >
      <Tab.Screen
        name="Camera"
        component={CameraScreen}
        options={{ tabBarIcon: getTabBarIcon('Camera') }}
      />
      <Tab.Screen
        name="Gallery"
        component={GalleryScreen}
        options={{ tabBarIcon: getTabBarIcon('Gallery') }}
      />
      <Tab.Screen
        name="SensorsScreen"
        component={SensorsScreen}
        options={{ tabBarIcon: getTabBarIcon('SensorsScreen') }}
      />
    </Tab.Navigator>
  );
}
