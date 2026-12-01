import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, CreditCard, ChevronRight } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { useAuthStore } from '../store/useAuthStore';
import axios from 'axios';
import API_URL from '../config';

const CartModal = () => {
    const { cartItems, isCartOpen, toggleCart, removeFromCart, updateQuantity, clearCart, getTotal } = useCartStore();
    const { token, user } = useAuthStore();
    const [loading, setLoading] = useState(false);
    const [invoice, setInvoice] = useState(null);
    const [error, setError] = useState(null);

    const handleCheckout = async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await axios.post(
                `${API_URL}/api/orders`,
                { items: cartItems, totalAmount: getTotal() },
                token ? { headers: { Authorization: `Bearer ${token}` } } : {}
            );
            
            setInvoice(response.data.invoice);
            clearCart();
        } catch (err) {
            setError('Error al procesar la compra. Inténtalo de nuevo.');
        } finally {
            setLoading(false);
        }
    };

    if (!isCartOpen) return null;

    return (
        <AnimatePresence>
            {isCartOpen && (
                <div className="fixed inset-0 z-[9999] flex justify-end bg-black/50 backdrop-blur-sm">
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        className="w-full max-w-md h-full bg-white shadow-2xl flex flex-col"
                    >
                        <div className="p-6 flex items-center justify-between border-b border-gray-100">
                            <h2 className="text-xl font-bold">Resumen de Compra</h2>
                            <button onClick={toggleCart} className="p-2 hover:bg-gray-100 rounded-full">
                                <X size={24} />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-6 space-y-6">
                            {invoice ? (
                                <div>
                                    <div className="bg-green-50 text-green-700 p-4 rounded-lg mb-6 border border-green-200">
                                        ¡Compra exitosa! Aquí tienes tu factura:
                                    </div>
                                    <pre className="bg-gray-50 p-4 rounded-lg text-xs md:text-sm font-mono whitespace-pre-wrap overflow-x-auto text-gray-800 border border-gray-200 shadow-inner">
                                        {invoice}
                                    </pre>
                                    <button
                                        onClick={() => { setInvoice(null); toggleCart(); }}
                                        className="mt-6 w-full btn-primary"
                                    >
                                        Cerrar y seguir comprando
                                    </button>
                                </div>
                            ) : cartItems.length === 0 ? (
                                <div className="text-center text-gray-500 py-12 flex flex-col items-center">
                                    <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                                        <X size={40} className="text-gray-300" />
                                    </div>
                                    <p className="font-medium text-lg text-gray-800">Tu carrito está vacío</p>
                                    <p className="text-sm mt-2">Agrega productos para continuar la compra</p>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {error && (
                                        <div className="bg-red-50 text-red-700 p-3 rounded text-sm mb-4">
                                            {error}
                                        </div>
                                    )}
                                    {cartItems.map(item => (
                                        <div key={item.id} className="flex gap-4 items-center bg-gray-50 p-3 rounded-lg border border-gray-100">
                                            <img src={item.images?.[0]} alt={item.name} className="w-16 h-16 object-cover rounded shadow-sm" />
                                            <div className="flex-1">
                                                <h4 className="font-medium text-sm text-gray-900">{item.name}</h4>
                                                <p className="font-bold text-gray-800 text-sm mt-1">${item.price}</p>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <input
                                                    type="number"
                                                    min="1"
                                                    value={item.quantity}
                                                    onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                                                    className="w-16 text-center border-gray-200 rounded py-1 text-sm bg-white"
                                                />
                                                <button onClick={() => removeFromCart(item.id)} className="text-gray-400 hover:text-red-500 transition-colors p-1">
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {!invoice && cartItems.length > 0 && (
                            <div className="p-6 border-t border-gray-100 bg-gray-50">
                                <div className="flex justify-between items-center mb-6">
                                    <span className="text-gray-600 font-medium">Total a pagar:</span>
                                    <span className="text-2xl font-bold">${getTotal().toFixed(2)}</span>
                                </div>
                                <button
                                    onClick={handleCheckout}
                                    disabled={loading}
                                    className="w-full btn-primary py-4 text-base shadow-lg shadow-primary/20 flex items-center justify-center gap-2 transition-transform active:scale-[0.98]"
                                >
                                    {loading ? 'Procesando...' : (
                                        <>
                                            <CreditCard size={20} />
                                            <span>Finalizar Compra</span>
                                            <ChevronRight size={18} className="ml-1" />
                                        </>
                                    )}
                                </button>
                            </div>
                        )}
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default CartModal;
