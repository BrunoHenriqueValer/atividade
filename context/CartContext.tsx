import React, { createContext, useContext, useState, useCallback, useMemo } from "react";

type Produto = {
  id: string;
  nome: string;
  preco: number;
};

type CartContextType = {
  carrinho: Produto[];
  addToCart: (produto: Produto) => void;
  total: number;
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: any) {
  const [carrinho, setCarrinho] = useState<Produto[]>([]);

  // ✅ adiciona item corretamente
  const addToCart = useCallback((produto: Produto) => {
    setCarrinho((prev) => [...prev, produto]);
  }, []);

  // ✅ recalcula sempre que carrinho muda
  const total = useMemo(() => {
    return carrinho.reduce((soma, item) => soma + item.preco, 0);
  }, [carrinho]);

  return (
    <CartContext.Provider value={{ carrinho, addToCart, total }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("Erro no CartContext");
  return context;
}