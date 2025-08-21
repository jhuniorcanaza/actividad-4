import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
} from "react-native";
import OrderItem from "../components/OrderItem";
import { db } from "../config/firebase";
import {
  collection,
  getDocs,
  query,
  orderBy,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";
import { MaterialIcons } from "@expo/vector-icons";

const OrdersScreen = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleDeleteOrder = async (order) => {
    try {
      // Aumentar el stock de cada producto del pedido
      for (const item of order.items) {
        const newStock = item.stock + item.quantity;
        await updateDoc(doc(db, "products", item.id), { stock: newStock });
      }
      // Eliminar el pedido
      await deleteDoc(doc(db, "orders", order.id));
      fetchOrders();
    } catch (error) {
      console.error("Error eliminando pedido: ", error);
    }
  };

  const fetchOrders = async () => {
    try {
      const q = query(collection(db, "orders"), orderBy("date", "desc"));
      const querySnapshot = await getDocs(q);
      const ordersList = [];
      querySnapshot.forEach((doc) => {
        ordersList.push({ id: doc.id, ...doc.data() });
      });
      setOrders(ordersList);
    } catch (error) {
      console.error("Error fetching orders: ", error);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#f5f6fa" />
      <View style={styles.header}>
        <MaterialIcons
          name="receipt-long"
          size={32}
          color="#2d98da"
          style={{ marginRight: 8 }}
        />
        <Text style={styles.headerTitle}>Mis Pedidos</Text>
      </View>
      <View style={styles.container}>
        {orders.length === 0 ? (
          <View style={styles.emptyBox}>
            <MaterialIcons name="info-outline" size={48} color="#b2bec3" />
            <Text style={styles.emptyText}>No hay pedidos realizados</Text>
          </View>
        ) : (
          <FlatList
            data={orders}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.card}>
                <OrderItem order={item} />
                <TouchableOpacity
                  style={{
                    backgroundColor: "#e74c3c",
                    padding: 8,
                    borderRadius: 6,
                    marginTop: 8,
                    alignItems: "center",
                  }}
                  onPress={() => handleDeleteOrder(item)}
                >
                  <MaterialIcons name="delete" size={20} color="#fff" />
                  <Text style={{ color: "#fff", fontWeight: "bold" }}>
                    Eliminar Pedido
                  </Text>
                </TouchableOpacity>
              </View>
            )}
            contentContainerStyle={{ paddingBottom: 16 }}
          />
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
});

export default OrdersScreen;
