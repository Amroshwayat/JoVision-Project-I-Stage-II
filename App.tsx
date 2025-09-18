import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import MainTabs from './src/navigation/MainTabs';
import MediaViewerScreen from './src/screens/MediaViewerScreen';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './src/navigation/types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{headerShown:false}}>
        <Stack.Screen name="MainTabs" component={MainTabs} />
        <Stack.Screen name="MediaViewer" component={MediaViewerScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
