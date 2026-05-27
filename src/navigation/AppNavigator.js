import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import MedicineDetailScreen from '../screens/MedicineDetailScreen';
import ChatbotScreen from '../screens/ChatbotScreen';

import PillboxScreen from '../screens/PillboxScreen';
import ScannerScreen from '../screens/ScannerScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Medical Assistant' }} />
        <Stack.Screen name="MedicineDetail" component={MedicineDetailScreen} options={{ title: 'Medicine Details' }} />
        <Stack.Screen name="Chatbot" component={ChatbotScreen} options={{ title: 'Medical Assistant' }} />
        <Stack.Screen name="Pillbox" component={PillboxScreen} options={{ title: 'Interaction Checker' }} />
        <Stack.Screen name="Scanner" component={ScannerScreen} options={{ title: 'Intelligent Scanner' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
