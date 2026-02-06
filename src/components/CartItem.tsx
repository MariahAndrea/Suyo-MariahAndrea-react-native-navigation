import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { CartItem } from '../context/CartContext';
import { globalStyles } from '../styles/Style';

export const CartItemRow = ({ item, onUpdate, theme }: { item: CartItem, onUpdate: (id: number, c: number) => void, theme: any }) => (
  <View style={[globalStyles.flexRow, { paddingVertical: 15, borderBottomWidth: 1, borderColor: theme.border }]}>
    <Text style={{ flex: 1, color: theme.text }} numberOfLines={1}>{item.title}</Text>

    <TouchableOpacity style={globalStyles.quantityBtn} onPress={() => onUpdate(item.id, -1)}>
      <Text style={globalStyles.quantityBtnText}>-</Text>
    </TouchableOpacity>

    <Text style={{ color: theme.text, marginHorizontal: 10 }}>{item.quantity}</Text>

    <TouchableOpacity style={globalStyles.quantityBtn} onPress={() => onUpdate(item.id, 1)}>
      <Text style={globalStyles.quantityBtnText}>+</Text>
    </TouchableOpacity>

  </View>
);