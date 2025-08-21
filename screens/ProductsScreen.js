import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, Button } from "react-native";
import ProductList from "../components/ProductList";
import { db } from "../config/firebase";
import { collection, getDocs } from "firebase/firestore";

const ProductsScreen = ({ navigation, cart, setCart }) => {
  const [products, setProducts] = useState([]);

  const handleAddProduct = () => {
    navigation.navigate("AddProduct");
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", () => {
      fetchProducts();
    });
    fetchProducts();
    return unsubscribe;
  }, [navigation]);

  const fetchProducts = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "products"));
      const productsList = [];
      querySnapshot.forEach((doc) => {
        productsList.push({ id: doc.id, ...doc.data() });
      });
      setProducts(productsList);
    } catch (error) {
      console.error("Error fetching products: ", error);
    }
  };

  const addToCart = (product) => {
    const existingItem = cart.find((item) => item.id === product.id);
    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  return (
    <View style={styles.container}>
      <Button title="Agregar producto" onPress={handleAddProduct} />
      <ProductList products={products} addToCart={addToCart} />
      <View style={styles.cartButton}>
        <Button
          title={`Ver Carrito (${cart.length})`}
          onPress={() => navigation.navigate("Cart")}
        />
        <Button
          title="Ver Pedidos"
          onPress={() => navigation.navigate("Orders")}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  cartButton: {
    marginTop: 10,
    flexDirection: "row",
    justifyContent: "space-between",
  },
});

export default ProductsScreen;
