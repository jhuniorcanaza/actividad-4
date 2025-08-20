import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const OrderItem = ({ order }) => {
  const formatDate = (timestamp) => {
    if (!timestamp) return 'Fecha no disponible';
    const date = timestamp.toDate();
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.orderId}>Pedido: {order.id}</Text>
      <Text style={styles.date}>{formatDate(order.date)}</Text>
      <Text style={styles.status}>Estado: {order.status}</Text>
      
      {order.items && order.items.map((item, index) => (
        <View key={index} style={styles.item}>
          <Text style={styles.itemName}>{item.name}</Text>
          <Text style={styles.itemDetails}>
            {item.quantity} x ${item.price.toFixed(2)} = ${(item.quantity * item.price).toFixed(2)}
          </Text>
        </View>
      ))}
      
      <Text style={styles.total}>Total: ${order.total?.toFixed(2)}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 15,
    marginVertical: 5,
    backgroundColor: '#fff',
    borderRadius: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1,
    elevation: 2,
  },
  orderId: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  date: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  status: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2e86de',
    marginBottom: 10,
  },
  item: {
    marginVertical: 3,
    paddingLeft: 10,
  },
  itemName: {
    fontSize: 14,
  },
  itemDetails: {
    fontSize: 12,
    color: '#666',
  },
  total: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 10,
    textAlign: 'right',
    color: '#2e86de',
  },
});

export default OrderItem;