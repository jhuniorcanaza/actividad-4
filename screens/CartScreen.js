import React from 'react';
import { View, Text, Button, StyleSheet, Alert } from 'react-native';
import CartItem from '../components/CartItem';
import { db } from '../config/firebase';
import { collection, addDoc, updateDoc, doc } from 'firebase/firestore';

const CartScreen = ({ route, navigation }) => {
  const { cart, setCart } = route.params;

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity === 0) {
      setCart(cart.filter(item => item.id !== productId));
    } else {
      setCart(cart.map(item => 
        item.id === productId ? { ...item, quantity: newQuantity } : item
      ));
    }
  };

  const getTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const placeOrder = async () => {
    if (cart.length === 0) {
      Alert.alert('Error', 'El carrito está vacío');
      return;
    }

    try {
      // Crear el pedido
      const orderData = {
        items: cart,
        total: getTotal(),
        status: 'pendiente',
        date: new Date(),
      };

      // Guardar en Firestore
      const docRef = await addDoc(collection(db, 'orders'), orderData);
      
      // Actualizar el stock de productos
      for (const item of cart) {
        const newStock = item.stock - item.quantity;
        await updateDoc(doc(db, 'products', item.id), { stock: newStock });
      }

      Alert.alert('Éxito', `Pedido realizado con ID: ${docRef.id}`);
      setCart([]);
      navigation.navigate('Orders');
    } catch (error) {
      console.error("Error placing order: ", error);
      Alert.alert('Error', 'No se pudo realizar el pedido');
    }
  };

  return (
    <View style={styles.container}>
      {cart.length === 0 ? (
        <Text style={styles.emptyText}>El carrito está vacío</Text>
      ) : (
        <>
          {cart.map(item => (
            <CartItem 
              key={item.id} 
              item={item} 
              updateQuantity={updateQuantity} 
            />
          ))}
          <View style={styles.totalContainer}>
            <Text style={styles.totalText}>Total: ${getTotal().toFixed(2)}</Text>
          </View>
          <Button title="Realizar Pedido" onPress={placeOrder} />
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  emptyText: {
    textAlign: 'center',
    fontSize: 18,
    marginTop: 20,
  },
  totalContainer: {
    marginTop: 20,
    padding: 10,
    borderTopWidth: 1,
    borderTopColor: '#ccc',
  },
  totalText: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'right',
  },
});

export default CartScreen;