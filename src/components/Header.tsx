import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { CartContext } from '../context/CartContext';
import { RootStackParamList } from '../navigation/AppNavigator';
import { Colors } from '../styles/Style';
import { FontAwesome, Ionicons, Feather } from '@expo/vector-icons';

export const Header = () => {
  const context = useContext(CartContext);
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();

  if (!context) return null;
  const { cart, isDarkMode, toggleTheme } = context;
  const theme = isDarkMode ? Colors.dark : Colors.light;

  return (
    <View style={[styles.navBar, { backgroundColor: theme.background, borderBottomColor: theme.border }]}>
      <Text style={[styles.storeName, { color: theme.text }]}>Moonstore</Text>
      
      <View style={styles.rightSection}>
        <TouchableOpacity onPress={toggleTheme} style={styles.iconBtn}>
          <Feather 
            name={isDarkMode ? 'sun' : 'moon'} 
            size={24} 
            color={theme.text} 
          />
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.cartBtn} 
          onPress={() => navigation.navigate('Cart')}
        >
          <FontAwesome 
            name="shopping-cart" 
            size={24} 
            color={theme.text} 
          />
          {cart.length > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{cart.length}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  navBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 50,
    paddingBottom: 15,
    borderBottomWidth: 1,
  },
  storeName: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBtn: {
    marginRight: 15,
  },
  cartBtn: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cartIcon: {
    fontSize: 24,
  },
  badge: {
    position: 'absolute',
    right: -6,
    top: -4,
    backgroundColor: 'red',
    borderRadius: 10,
    width: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
});