import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from '../screens/Home';
import CartScreen from '../screens/Cart';
import CheckoutScreen from '../screens/Checkout';
import { Header } from '../components/Header';

export type RootStackParamList = {
  Home: undefined;
  Cart: undefined;
  Checkout: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

export const AppNavigator = () => (
  <Stack.Navigator>
    <Stack.Screen 
      name="Home" 
      component={HomeScreen} 
      options={{ header: () => <Header /> }} 
    />
    <Stack.Screen 
      name="Cart" 
      component={CartScreen} 
      options={{ 
        headerShown: true, 
        title: 'My Cart' 
      }} 
    />
    <Stack.Screen 
      name="Checkout" 
      component={CheckoutScreen} 
      options={{ title: 'Checkout' }} 
    />
  </Stack.Navigator>
);