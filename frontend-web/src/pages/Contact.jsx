import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, UserPlus, CheckCircle } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';
import { useNavigate } from 'react-router-dom';

/**
 * @component Contact
 * @description Página de contacto con información de la empresa y formulario de registro para nuevos clientes.
 */
const Contact = () => {
    const { register } = useAuthStore();
    const navigate = useNavigate();
    
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: ''
    });
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState(null);

    const handleRegister = async (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus(null);
        
        const result = await register(formData.name, formData.email, formData.password);
        
        if (result.success) {
            setStatus({ type: 'success', text: '¡Registro exitoso! Ya puedes iniciar sesión.' });
            setFormData({ name: '', email: '', password: '' });
            setTimeout(() => navigate('/login'), 2000);
        } else {
            setStatus({ type: 'error', text: result.error });
        }
        setLoading(false);
    };

    return (
        <div className="container mx-auto px-6 py-12 max-w-6xl">
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-16"
            >
                <h1 className="text-4xl font-bold text-gray-900 mb-4">Contáctanos & Únete</h1>
                <p className="text-gray-500 max-w-2xl mx-auto">
                    ¿Tienes dudas? Estamos aquí para ayudarte. Además, regístrate ahora para comenzar tu experiencia de compra premium.
                </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                {/* Información de Contacto */}
                <div className="space-y-12">
                    <div>
                        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                            <Mail className="text-primary" size={24} />
                            Información de Contactos
                        </h2>
                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="bg-gray-100 p-3 rounded-full text-primary">
                                    <Phone size={20} />
                                </div>
                                <div>
                                    <p className="font-semibold text-gray-900">Teléfono</p>
                                    <p className="text-gray-500">+1 (829) 000-0000</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="bg-gray-100 p-3 rounded-full text-primary">
                                    <Mail size={20} />
                                </div>
                                <div>
                                    <p className="font-semibold text-gray-900">Email Corporativo</p>
                                    <p className="text-gray-500">contacto@tienda.code</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="bg-gray-100 p-3 rounded-full text-primary">
                                    <MapPin size={20} />
                                </div>
                                <div>
                                    <p className="font-semibold text-gray-900">Ubicación</p>
                                    <p className="text-gray-500">Ave. Principal #123, Distrito Tecnológico</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-primary/5 p-8 rounded-2xl border border-primary/10">
                        <h3 className="font-bold text-lg mb-2 text-primary">¿Por qué registrarte?</h3>
                        <ul className="space-y-3 text-sm text-gray-600">
                            <li className="flex items-center gap-2">
                                <CheckCircle size={16} className="text-green-500" />
                                Acceso a todo nuestro catálogo premium.
                            </li>
                            <li className="flex items-center gap-2">
                                <CheckCircle size={16} className="text-green-500" />
                                Seguimiento de tus pedidos en tiempo real.
                            </li>
                            <li className="flex items-center gap-2">
                                <CheckCircle size={16} className="text-green-500" />
                                Ofertas exclusivas para miembros registrados.
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Formulario de Registro */}
                <div className="card p-8 md:p-12 shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16" />
                    
                    <h2 className="text-2xl font-bold mb-8 flex items-center gap-2 relative">
                        <UserPlus className="text-primary" size={24} />
                        Registro de Clientes
                    </h2>

                    {status && (
                        <motion.div 
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            className={`p-4 rounded-lg mb-6 text-sm flex items-center gap-2 ${
                                status.type === 'success' ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-red-50 text-red-700 border border-red-100'
                            }`}
                        >
                            {status.type === 'success' && <CheckCircle size={18} />}
                            {status.text}
                        </motion.div>
                    )}

                    <form onSubmit={handleRegister} className="space-y-6 relative">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Nombre Completo</label>
                            <input 
                                type="text"
                                required
                                value={formData.name}
                                onChange={(e) => setFormData({...formData, name: e.target.value})}
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none"
                                placeholder="Ej. Juan Pérez"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Correo Electrónico</label>
                            <input 
                                type="email"
                                required
                                value={formData.email}
                                onChange={(e) => setFormData({...formData, email: e.target.value})}
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none"
                                placeholder="tu@email.com"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Contraseña</label>
                            <input 
                                type="password"
                                required
                                minLength={6}
                                value={formData.password}
                                onChange={(e) => setFormData({...formData, password: e.target.value})}
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none"
                                placeholder="••••••••"
                            />
                        </div>

                        <button 
                            type="submit"
                            disabled={loading}
                            className="w-full btn-primary py-4 rounded-xl flex items-center justify-center gap-2 hover:shadow-xl transition-all disabled:opacity-50 mt-8"
                        >
                            {loading ? 'Procesando...' : (
                                <>
                                    <span>Crear Cuenta Ahora</span>
                                    <Send size={18} />
                                </>
                            )}
                        </button>
                    </form>
                    
                    <p className="text-center text-xs text-gray-400 mt-6">
                        Al registrarte, confirmas que aceptas nuestros términos y condiciones de uso.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Contact;
