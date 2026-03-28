import React, { useRef } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { useCart } from "../context/CartContext";
import { produtos } from "../data/produtos";

export default function Index() {
  const { total, addToCart, carrinho } = useCart();

  // useRef (requisito)
  const inputRef = useRef<TextInput>(null);

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 20 }}>Produtos</Text>

      {/* Input só pra cumprir useRef */}
      <TextInput
        ref={inputRef}
        placeholder="Clique no botão para focar"
        style={{ borderWidth: 1, marginVertical: 10 }}
      />

      <TouchableOpacity onPress={() => inputRef.current?.focus()}>
        <Text>Focar input</Text>
      </TouchableOpacity>

      {/* LISTA DE PRODUTOS */}
      {produtos.map((p) => (
        <TouchableOpacity
          key={p.id}
          onPress={() => addToCart(p)} // 🔥 adiciona direto
          style={{
            marginTop: 10,
            padding: 10,
            borderWidth: 1,
            borderRadius: 5,
          }}
        >
          <Text>{p.nome}</Text>
          <Text>R$ {p.preco}</Text>
          <Text style={{ color: "green" }}>
            + Adicionar ao carrinho
          </Text>
        </TouchableOpacity>
      ))}

      {/* INFO DO CARRINHO */}
      <Text style={{ marginTop: 20 }}>
        Itens no carrinho: {carrinho.length}
      </Text>

      <Text style={{ fontSize: 18 }}>
        Total: R$ {total}
      </Text>
    </View>
  );
}