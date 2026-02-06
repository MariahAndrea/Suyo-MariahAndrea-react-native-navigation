import { StyleSheet } from 'react-native';

export const Colors = {
  primary: '#7c658f',
  success: '#54ad50',
  light: { 
    background: '#ffffff', 
    text: '#000000', 
    border: '#eeeeee',
    },
  dark: { 
    background: '#19191a', 
    text: '#ffffff', 
    border: '#333333',
  },
};

export const globalStyles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 16 
  },
  flexRow: { 
    flexDirection: 'row', 
    alignItems: 'center' 
  },
  center: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  productImg: { 
    width: 70, 
    height: 70, 
    borderRadius: 10, 
    marginRight: 12, 
    backgroundColor: '#fff' 
  },
  btn: { 
    backgroundColor: Colors.primary, 
    padding: 10,
    borderRadius: 20, 
    alignItems: 'center',
  },
  btnText: { 
    color: '#fff', 
    fontWeight: 'bold', 
    fontSize: 16 
  },
  productContainer: {
    flexDirection: 'column'
  },
    quantityBtn: {
    backgroundColor: Colors.primary,
    borderRadius: 5,
    paddingHorizontal: 12,
    paddingVertical: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },

});