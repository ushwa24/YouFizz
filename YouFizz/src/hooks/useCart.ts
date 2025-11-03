import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';

export interface CartItem {
  id: string;
  product_id: string;
  product_name: string;
  quantity: number;
  price: number;
  session_id: string;
  created_at: string;
  updated_at: string;
}

const getSessionId = () => {
  let sessionId = localStorage.getItem('cart_session_id');
  if (!sessionId) {
    sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    localStorage.setItem('cart_session_id', sessionId);
  }
  return sessionId;
};

export const useCart = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);
  const sessionId = getSessionId();

  const fetchCart = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('cart_items')
      .select('*')
      .eq('session_id', sessionId);

    if (error) {
      console.error('Error fetching cart:', error);
    } else {
      setCartItems(data || []);
    }
    setLoading(false);
  }, [sessionId]);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const addToCart = useCallback(async (productId: string, productName: string, quantity: number = 1, price: number = 0) => {
    const existingItem = cartItems.find(item => item.product_id === productId);

    if (existingItem) {
      const { error } = await supabase
        .from('cart_items')
        .update({ quantity: existingItem.quantity + quantity, updated_at: new Date().toISOString() })
        .eq('id', existingItem.id);

      if (error) {
        console.error('Error updating cart:', error);
        return;
      }
    } else {
      const { error } = await supabase
        .from('cart_items')
        .insert([
          {
            product_id: productId,
            product_name: productName,
            quantity,
            price,
            session_id: sessionId,
          },
        ]);

      if (error) {
        console.error('Error adding to cart:', error);
        return;
      }
    }

    await fetchCart();
  }, [cartItems, sessionId, fetchCart]);

  const removeFromCart = useCallback(async (cartItemId: string) => {
    const { error } = await supabase
      .from('cart_items')
      .delete()
      .eq('id', cartItemId);

    if (error) {
      console.error('Error removing from cart:', error);
      return;
    }

    await fetchCart();
  }, [fetchCart]);

  const updateQuantity = useCallback(async (cartItemId: string, quantity: number) => {
    if (quantity <= 0) {
      await removeFromCart(cartItemId);
      return;
    }

    const { error } = await supabase
      .from('cart_items')
      .update({ quantity, updated_at: new Date().toISOString() })
      .eq('id', cartItemId);

    if (error) {
      console.error('Error updating quantity:', error);
      return;
    }

    await fetchCart();
  }, [fetchCart, removeFromCart]);

  const clearCart = useCallback(async () => {
    const { error } = await supabase
      .from('cart_items')
      .delete()
      .eq('session_id', sessionId);

    if (error) {
      console.error('Error clearing cart:', error);
      return;
    }

    setCartItems([]);
  }, [sessionId]);

  return {
    cartItems,
    loading,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    sessionId,
  };
};
