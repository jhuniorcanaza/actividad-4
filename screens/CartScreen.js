import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Alert,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import CartItem from "../components/CartItem";
import { db } from "../config/firebase";
import { collection, addDoc, updateDoc, doc } from "firebase/firestore";

const CartScreen = ({ cart, setCart, navigation }) => {
  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity === 0) {
      setCart(cart.filter((item) => item.id !== productId));
    } else {
      setCart(
        cart.map((item) =>
          item.id === productId ? { ...item, quantity: newQuantity } : item
        )
      );
    }
  };

  const getTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const placeOrder = async () => {
    if (cart.length === 0) {
      Alert.alert("Error", "El carrito está vacío");
      return;
    }

    try {
      // Validar stock antes de realizar pedido
      for (const item of cart) {
        if (item.quantity > item.stock) {
          Alert.alert(
            "Stock insuficiente",
            `No hay suficiente stock para ${item.name}`
          );
          return;
        }
      }

      // Crear el pedido
      const orderData = {
        items: cart,
        total: getTotal(),
        status: "pendiente",
        date: new Date(),
      };

      // Guardar en Firestore
      const docRef = await addDoc(collection(db, "orders"), orderData);

      // Actualizar el stock de productos
      for (const item of cart) {
        const newStock = item.stock - item.quantity;
        await updateDoc(doc(db, "products", item.id), { stock: newStock });
      }

      Alert.alert("Éxito", `Pedido realizado con ID: ${docRef.id}`);
      setCart([]);
      navigation.navigate("Orders");
    } catch (error) {
      console.error("Error placing order: ", error);
      Alert.alert("Error", "No se pudo realizar el pedido");
    }
  };

  const clearCart = () => {
    setCart([]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#f5f6fa" />
      <View style={styles.header}>
        <MaterialIcons
          name="shopping-cart"
          size={32}
          color="#2d98da"
          style={{ marginRight: 8 }}
        />
        <Text style={styles.headerTitle}>Carrito de Compras</Text>
      </View>
      <View style={styles.container}>
        {cart.length === 0 ? (
          <View style={styles.emptyBox}>
            <MaterialIcons
              name="remove-shopping-cart"
              size={48}
              color="#b2bec3"
            />
            <Text style={styles.emptyText}>El carrito está vacío</Text>
          </View>
        ) : (
          <>
            {cart.map((item) => (
              <View style={styles.card} key={item.id}>
                <CartItem item={item} updateQuantity={updateQuantity} />
              </View>
            ))}
            <View style={styles.totalContainer}>
              <Text style={styles.totalText}>
                Total: ${getTotal().toFixed(2)}
              </Text>
            </View>
            <TouchableOpacity style={styles.orderButton} onPress={placeOrder}>
              <MaterialIcons
                name="send"
                size={22}
                color="#fff"
                style={{ marginRight: 6 }}
              />
              <Text style={styles.orderButtonText}>Realizar Pedido</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.orderButton,
                { backgroundColor: "#b2bec3", marginTop: 8 },
              ]}
              onPress={clearCart}
            >
              <MaterialIcons
                name="delete"
                size={22}
                color="#fff"
                style={{ marginRight: 6 }}
              />
              <Text style={styles.orderButtonText}>Vaciar Carrito</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f5f6fa",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
    backgroundColor: "#f5f6fa",
    borderBottomWidth: 1,
    borderBottomColor: "#d1d8e0",
    marginBottom: 4,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#2d98da",
    letterSpacing: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: 12,
    paddingTop: 8,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    marginVertical: 8,
    padding: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  emptyBox: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 40,
  },
  emptyText: {
    textAlign: "center",
    fontSize: 18,
    marginTop: 12,
    color: "#636e72",
  },
  totalContainer: {
    marginTop: 20,
    padding: 10,
    borderTopWidth: 1,
    borderTopColor: "#d1d8e0",
  },
  totalText: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "right",
    color: "#2d98da",
  },
  orderButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#2d98da",
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 18,
    marginBottom: 8,
    shadowColor: "#2d98da",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },
  orderButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    letterSpacing: 1,
  },
});

export default CartScreen;
