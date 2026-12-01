import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useCartStore = create(
    persist(
        (set, get) => ({
            cartItems: [],
            isCartOpen: false,

            addToCart: (product) => set((state) => {
                const existingItem = state.cartItems.find(item => item.id === product.id);
                if (existingItem) {
                    return {
                        cartItems: state.cartItems.map(item =>
                            item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                        ),
                        isCartOpen: true
                    };
                }
                return { cartItems: [...state.cartItems, { ...product, quantity: 1 }], isCartOpen: true };
            }),

            removeFromCart: (productId) => set((state) => ({
                cartItems: state.cartItems.filter(item => item.id !== productId)
            })),

            updateQuantity: (productId, quantity) => set((state) => ({
                cartItems: state.cartItems.map(item =>
                    item.id === productId ? { ...item, quantity: Math.max(1, quantity) } : item
                )
            })),

            clearCart: () => set({ cartItems: [] }),

            toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen })),
            setCartOpen: (isOpen) => set({ isCartOpen: isOpen }),

            getTotal: () => {
                const state = get();
                return state.cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
            }
        }),
        {
            name: 'ecommerce-cart'
        }
    )
);
