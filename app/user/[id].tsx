import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { produtos } from "../../data/produtos";
import { useCart } from "../../context/CartContext";

export default function Produto() {
  const { id } = useLocalSearchParams();
  const { addToCart } = useCart();

  const produto = produtos.find((p) => p.id === id);

  if (!produto) {
    return <Text>Produto não encontrado</Text>;
  }

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 20 }}>{produto.nome}</Text>
      <Text>Preço: R$ {produto.preco}</Text>

      <TouchableOpacity
        onPress={() => addToCart(produto)} // 🔥 ESSENCIAL
        style={{ marginTop: 20 }}
      >
        <Text>Adicionar ao carrinho</Text>
      </TouchableOpacity>
    </View>
  );
}