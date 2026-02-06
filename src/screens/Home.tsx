import React, { useContext } from 'react';
import { View, FlatList, TouchableOpacity, Text, ActivityIndicator, Button } from 'react-native';
import { CartContext } from '../context/CartContext';
import { useFetchProducts } from '../hooks/useFetchProducts';
import { ProductItem } from '../components/ProductItem';
import { globalStyles, Colors } from '../styles/Style';

export default function HomeScreen({ navigation }: any ) {
  const { products, loading } = useFetchProducts();
  const context = useContext(CartContext);
  if (!context) {
    return null;
  }
  const theme = context.isDarkMode ? Colors.dark : Colors.light;

  return(
    <View style={[globalStyles.container, { backgroundColor: theme.background }]}>
      {loading ? (
        <ActivityIndicator size="large" style={globalStyles.center} />
      ) : (
        <FlatList
          data={products}
          keyExtractor={(item) => item.id.toString()}
          numColumns={2}
          columnWrapperStyle={{ justifyContent: 'space-between' }}
          renderItem={({ item }) => (
            <ProductItem
              item={item}
              onAdd={context.addToCart}
              theme={theme}
            />
          )}
        />
      )}
    </View>
  );
}