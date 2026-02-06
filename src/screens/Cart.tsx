import React, { useContext, useLayoutEffect } from 'react';
import { View, FlatList, TouchableOpacity, Text, Button, StyleSheet } from 'react-native';
import { CartContext } from '../context/CartContext';
import { CartItemRow } from '../components/CartItem';
import { globalStyles, Colors } from '../styles/Style';

export default function CartScreen({ navigation }: any) {
  const context = useContext(CartContext);
  if (!context) return null;
  const { cart, isDarkMode, updateQuantity } = context;
  const theme = context.isDarkMode ? Colors.dark : Colors.light;

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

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
        <View style={[styles.footer, { backgroundColor: theme.background, borderTopColor: theme.border }]}>
          <View style={styles.subtotalRow}>
            <Text style={[styles.subtotalText, { color: theme.text }]}>Subtotal:</Text>
            <Text style={[styles.subtotalAmount, { color: theme.text }]}>
              ${subtotal.toFixed(2)}
            </Text>
          </View>

          <TouchableOpacity 
            style={[globalStyles.btn, { backgroundColor: Colors.success }]} 
            onPress={() => navigation.navigate('Checkout')}
          >
            <Text style={globalStyles.btnText}>Proceed to Checkout</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    borderTopWidth: 1,
  },
  subtotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  subtotalText: {
    fontSize: 18,
    fontWeight: '600',
  },
  subtotalAmount: {
    fontSize: 18,
    fontWeight: '400',
  },
});