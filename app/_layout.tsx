import React from "react";
import { Stack } from "expo-router";
import { CartProvider } from "../context/CartContext";

export default function Layout() {
  return (
    <CartProvider>
      <Stack>
        <Stack.Screen name="index" options={{ title: "Home" }} />
        <Stack.Screen name="produto/[id]" options={{ title: "Detalhe" }} />
      </Stack>
    </CartProvider>
  );
}