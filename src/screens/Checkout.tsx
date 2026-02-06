import React, { useContext, useLayoutEffect } from 'react';
import { View, Text, Button, Alert, ScrollView, TouchableOpacity } from 'react-native';
import { CartContext } from '../context/CartContext';
import { globalStyles, Colors } from '../styles/Style';

export default function CheckoutScreen({ navigation }: any) {
  const context = useContext(CartContext);
  if (!context) return null;
  const { cart, clearCart, isDarkMode } = context;
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const theme = isDarkMode ? Colors.dark : Colors.light;

  useLayoutEffect(() => {
    navigation.setOptions({
      headerStyle: {
        backgroundColor: theme.background,
      },
      headerTintColor: theme.text,
      headerTitleStyle: {
        color: theme.text,
      },
    });
  }, [navigation, theme]);

  const handlePay = () => {
    Alert.alert("Success", "Order Placed!", [{ text: "OK", onPress: () => { clearCart(); navigation.navigate('Home'); } }]);
  };

  return (
    <View style={[globalStyles.container, { backgroundColor: theme.background }]}>
      <ScrollView>
        <Text style={[globalStyles.btnText, { color: theme.text, fontSize: 24, marginBottom: 20 }]}>Summary</Text>
        {cart.map(item => (
          <View key={item.id} style={[globalStyles.flexRow, { marginBottom: 10 }]}>
            <Text style={{ flex: 1, color: theme.text }}>{item.title} (x{item.quantity})</Text>
            <Text style={{ color: theme.text }}>${(item.price * item.quantity).toFixed(2)}</Text>
          </View>
        ))}

      </ScrollView>

      <View style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: 16, backgroundColor: theme.background, borderTopWidth: 1, borderColor: theme.border, }}>
 
          <Text style={{ color: theme.text, fontSize: 18, fontWeight: 'bold', marginVertical: 10 }}>
            Total: ${total.toFixed(2)}
          </Text>

          <TouchableOpacity
            style={[ globalStyles.btn, { backgroundColor: Colors.success},]} onPress={handlePay}>
            <Text style={globalStyles.btnText}>Confirm Order</Text>
          </TouchableOpacity>
      
      </View>
    </View>
  );
}