import "react-native-gesture-handler";
import React, { useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import ProductsScreen from "./screens/ProductsScreen";
import CartScreen from "./screens/CartScreen";
import OrdersScreen from "./screens/OrdersScreen";
import AddProductScreen from "./screens/AddProductScreen";

const Stack = createStackNavigator();

export default function App() {
  const [cart, setCart] = useState([]);
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Products">
        <Stack.Screen name="Products" options={{ title: "Productos" }}>
          {(props) => (
            <ProductsScreen {...props} cart={cart} setCart={setCart} />
          )}
        </Stack.Screen>
        <Stack.Screen
          name="AddProduct"
          options={{ title: "Agregar Producto" }}
          component={AddProductScreen}
        />
        <Stack.Screen name="Cart" options={{ title: "Carrito de Compras" }}>
          {(props) => <CartScreen {...props} cart={cart} setCart={setCart} />}
        </Stack.Screen>
        <Stack.Screen
          name="Orders"
          component={OrdersScreen}
          options={{ title: "Historial de Pedidos" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
