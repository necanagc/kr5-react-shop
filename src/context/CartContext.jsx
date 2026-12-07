import { useEffect, useState } from 'react';
import { CartContext } from './cartContext';

const CART_STORAGE_KEY = 'muztorg_cart';

function readCart() {
  try {
    const storedCart = localStorage.getItem(CART_STORAGE_KEY);
    if (!storedCart) {
      return [];
    }

    const parsedCart = JSON.parse(storedCart);
    if (!Array.isArray(parsedCart)) {
      console.error('Сохранённая корзина имеет неверный формат.');
      return [];
    }

    return parsedCart.filter((item) => (
      item &&
      Number.isSafeInteger(item.id) &&
      Number.isSafeInteger(item.count) &&
      item.count > 0
    ));
  } catch (error) {
    console.error('Не удалось прочитать корзину:', error);
    return [];
  }
}

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(readCart);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch (error) {
      console.error('Не удалось сохранить корзину:', error);
    }
  }, [cartItems]);

  useEffect(() => {
    function handleStorage(event) {
      if (event.key === CART_STORAGE_KEY) {
        setCartItems(readCart());
      }
    }

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  function addToCart(productId, count = 1) {
    const numericId = Number(productId);
    if (!Number.isSafeInteger(numericId) || numericId <= 0 ||
        !Number.isSafeInteger(count) || count <= 0) {
      throw new Error('Для добавления в корзину нужны корректные ID и количество.');
    }

    setCartItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.id === numericId);
      if (existingItem) {
        return currentItems.map((item) => (
          item.id === numericId
            ? { ...item, count: item.count + count }
            : item
        ));
      }

      return [...currentItems, { id: numericId, count }];
    });
  }

  function updateCartCount(productId, count) {
    const numericId = Number(productId);
    if (!Number.isSafeInteger(numericId) || numericId <= 0 ||
        !Number.isSafeInteger(count)) {
      throw new Error('Для изменения корзины нужны корректные ID и количество.');
    }

    setCartItems((currentItems) => (
      count <= 0
        ? currentItems.filter((item) => item.id !== numericId)
        : currentItems.map((item) => (
          item.id === numericId ? { ...item, count } : item
        ))
    ));
  }

  function removeFromCart(productId) {
    const numericId = Number(productId);
    setCartItems((currentItems) => (
      currentItems.filter((item) => item.id !== numericId)
    ));
  }

  function clearCart() {
    setCartItems([]);
  }

  const cartCount = cartItems.reduce((total, item) => total + item.count, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        addToCart,
        updateCartCount,
        removeFromCart,
        clearCart
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
