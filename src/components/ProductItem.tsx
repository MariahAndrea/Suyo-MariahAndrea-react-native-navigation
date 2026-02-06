import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Product } from '../context/CartContext';
import { globalStyles, Colors } from '../styles/Style';

interface Props {
  item: Product;
  onAdd: (item: Product) => void;
  theme: typeof Colors.light;
}

export const ProductItem = ({ item, onAdd, theme }: Props) => (
  <View style = {[styles.card, { borderColor: theme.border }]}>

    <Image source={{ uri: item.image }} style={styles.image} />

    <View style = {styles.info}>
      <Text style = {[styles.title, { color: theme.text }]} numberOfLines={1}>{item.title}</Text>
      <Text style = {{ color: theme.text }}>${item.price.toFixed(2)}</Text>
      <View style={styles.buttonWrapper}>
      <TouchableOpacity 
        style={[globalStyles.Button, styles.customButton]} 
        onPress={() => onAdd(item)}
      >
        <Text style={styles.buttonText}>Add to Cart</Text>
      </TouchableOpacity>
    </View>
    </View>

  </View>
);

const styles = StyleSheet.create({
  card: {
    width: '48%',
    padding: 15,
    borderWidth: 1,
    borderRadius: 12,
    marginBottom: 12,

  },
  image: {
    width: '100%',
    height: 150,
    borderRadius: 10,
    marginBottom: 8,
    alignSelf: 'center',

  },
  info: { 
    flex: 1 
  },
  title: { 
    fontWeight: 'bold', 
    fontSize: 14, 
    marginBottom: 4 
  },
  buttonWrapper: { 
    alignSelf: 'center', 
    marginTop: 5, 
  },
  customButton: {
    backgroundColor: Colors.primary, 
    borderRadius: 40,         
    paddingVertical: 10,
    paddingHorizontal: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },
});