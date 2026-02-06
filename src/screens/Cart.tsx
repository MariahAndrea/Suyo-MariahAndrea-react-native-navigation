import React, { useContext, useLayoutEffect } from 'react';
import { View, FlatList, TouchableOpacity, Text, Button } from 'react-native';
import { CartContext } from '../context/CartContext';
import { CartItemRow } from '../components/CartItem';
import { globalStyles, Colors } from '../styles/Style';

export default function CartScreen({ navigation }: any) {
  const context = useContext(CartContext);
  if (!context) return null;
  const theme = context.isDarkMode ? Colors.dark : Colors.light;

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


  return (
    <View style={[globalStyles.container, { backgroundColor: theme.background }]}>
      <FlatList
        data={context.cart}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => <CartItemRow item={item} onUpdate={context.updateQuantity} theme={theme} 
      />}
        ListEmptyComponent={<Text style={{ color: theme.text, textAlign: 'center', marginTop: 20 }}>Cart is empty</Text>}
      />
      {context.cart.length > 0 && (
        <TouchableOpacity 
          style={[globalStyles.btn, { backgroundColor: Colors.success }]} 
          onPress={() => navigation.navigate('Checkout')}
        >
          <Text style={globalStyles.btnText}>Proceed to Checkout</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}