import React from "react";
import { View, Text, StyleSheet, Alert, TouchableOpacity } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

const CartItem = ({ item, updateQuantity }) => {
  const handleIncrease = () => {
    if (item.quantity < item.stock) {
      updateQuantity(item.id, item.quantity + 1);
    } else {
      Alert.alert(
        "Stock insuficiente",
        "No puedes agregar más de lo disponible."
      );
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.price}>${item.price.toFixed(2)} c/u</Text>
        <Text style={styles.stock}>Stock disponible: {item.stock}</Text>
      </View>
      <View style={styles.quantityControls}>
        <TouchableOpacity
          style={styles.iconButton}
          onPress={() => updateQuantity(item.id, item.quantity - 1)}
        >
          <MaterialIcons name="remove" size={22} color="#636e72" />
        </TouchableOpacity>
        <Text style={styles.quantity}>{item.quantity}</Text>
        <TouchableOpacity style={styles.iconButton} onPress={handleIncrease}>
          <MaterialIcons name="add" size={22} color="#2d98da" />
        </TouchableOpacity>
      </View>
      <Text style={styles.subtotal}>
        Subtotal: ${(item.price * item.quantity).toFixed(2)}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    marginVertical: 5,
    backgroundColor: "#fff",
    borderRadius: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1,
    elevation: 2,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
  },
  price: {
    fontSize: 14,
    color: "#666",
  },
  stock: {
    fontSize: 12,
    color: "#2d98da",
    marginTop: 2,
  },
  quantityControls: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 10,
    backgroundColor: "#f5f6fa",
    borderRadius: 8,
    padding: 4,
  },
  iconButton: {
    backgroundColor: "#fff",
    borderRadius: 6,
    padding: 4,
    marginHorizontal: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
  },
  quantity: {
    marginHorizontal: 10,
    fontSize: 16,
    fontWeight: "bold",
  },
  subtotal: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#2d98da",
    marginLeft: 8,
  },
});

export default CartItem;
