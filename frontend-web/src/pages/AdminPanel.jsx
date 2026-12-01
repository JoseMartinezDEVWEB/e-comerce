import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useConfigStore } from '../store/useConfigStore';
import { useAuthStore } from '../store/useAuthStore';
import { Save, Palette, Image as ImageIcon, Sparkles, PlusCircle, Users, Layout } from 'lucide-react';
import axios from 'axios';

import API_URL from '../config';

/**
 * @component AdminPanel
 * @description Panel de control dinámico para editar la identidad, publicaciones y roles.
 */
const AdminPanel = () => {
    const { config, fetchConfig } = useConfigStore();
    const { token, user } = useAuthStore();

    const [activeTab, setActiveTab] = useState('config'); // 'config', 'publications', 'users'
    const [form, setForm] = useState({ ...config });
    const [saving, setSaving] = useState(false);
    const [mensaje, setMensaje] = useState(null);

    // Publication states
    const [pubForm, setPubForm] = useState({ title: '', content: '', imageUrl: '' });
    
    // User states
    const [userForm, setUserForm] = useState({ name: '', email: '', password: '' });

    const handleSaveConfig = async () => {
        setSaving(true);
        try {
            await axios.post(`${API_URL}/api/config`, form, {
                headers: { Authorization: `Bearer ${token}` }
            });
            await fetchConfig();
            setMensaje({ type: 'success', text: 'Configuración guardada correctamente' });
        } catch (error) {
            setMensaje({ type: 'error', text: 'Error al guardar la configuración' });
        } finally {
            setSaving(false);
            setTimeout(() => setMensaje(null), 3000);
        }
    };

    const handleSavePublication = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            await axios.post(`${API_URL}/api/publications`, pubForm, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setMensaje({ type: 'success', text: 'Publicación creada exitosamente' });
            setPubForm({ title: '', content: '', imageUrl: '' });
        } catch (error) {
            setMensaje({ type: 'error', text: 'Error al crear la publicación' });
        } finally {
            setSaving(false);
            setTimeout(() => setMensaje(null), 3000);
        }
    }

    const handleSaveOwner = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            await axios.post(`${API_URL}/api/auth/register-owner`, userForm, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setMensaje({ type: 'success', text: 'Dueño registrado exitosamente' });
            setUserForm({ name: '', email: '', password: '' });
        } catch (error) {
            setMensaje({ type: 'error', text: error.response?.data?.error || 'Error al registrar dueño' });
        } finally {
            setSaving(false);
            setTimeout(() => setMensaje(null), 3000);
        }
    }

    return (
        <div className="container mx-auto px-6 py-12 max-w-5xl">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Panel de Administración</h1>
                    <p className="text-gray-500">Personaliza la tienda y gestiona el contenido.</p>
                </div>
                {activeTab === 'config' && (
                    <button
                        onClick={handleSaveConfig}
                        disabled={saving}
                        className="btn-primary flex items-center gap-2"
                    >
                        <Save size={18} />
                        {saving ? 'Guardando...' : 'Guardar Cambios'}
                    </button>
                )}
            </div>

            {/* Tabs */}
            <div className="flex gap-4 mb-8 border-b border-gray-200 pb-px">
                <button 
                    onClick={() => setActiveTab('config')} 
                    className={`pb-3 font-semibold px-2 border-b-2 transition-colors ${activeTab === 'config' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                >
                    <Layout size={18} className="inline mr-2" />
                    Diseño y Textos
                </button>
                <button 
                    onClick={() => setActiveTab('publications')} 
                    className={`pb-3 font-semibold px-2 border-b-2 transition-colors ${activeTab === 'publications' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                >
                    <PlusCircle size={18} className="inline mr-2" />
                    Publicaciones
                </button>
                {user?.role === 'ADMIN' && (
                    <button 
                        onClick={() => setActiveTab('users')} 
                        className={`pb-3 font-semibold px-2 border-b-2 transition-colors ${activeTab === 'users' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                    >
                        <Users size={18} className="inline mr-2" />
                        Dueños
                    </button>
                )}
            </div>

            {mensaje && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-4 rounded-lg mb-6 ${mensaje.type === 'success' ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-red-50 text-red-700 border border-red-100'}`}
                >
                    {mensaje.text}
                </motion.div>
            )}

            {/* CONFIG TAB */}
            {activeTab === 'config' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* APARIENCIA GENERAL */}
                    <div className="card p-6 flex flex-col gap-4">
                        <div className="flex items-center gap-2 mb-2 text-primary font-semibold">
                            <Palette size={20} />
                            <h2>Apariencia General</h2>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Nombre de la Tienda</label>
                            <input
                                type="text"
                                value={form.appName || ''}
                                onChange={(e) => setForm({ ...form, appName: e.target.value })}
                                className="w-full border-gray-200 rounded-lg text-sm"
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Color Primario</label>
                                <div className="flex gap-2">
                                    <input
                                        type="color"
                                        value={form.primaryColor || '#000'}
                                        onChange={(e) => setForm({ ...form, primaryColor: e.target.value })}
                                        className="w-12 h-10 rounded cursor-pointer"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Color Secundario</label>
                                <div className="flex gap-2">
                                    <input
                                        type="color"
                                        value={form.secondaryColor || '#fff'}
                                        onChange={(e) => setForm({ ...form, secondaryColor: e.target.value })}
                                        className="w-12 h-10 rounded cursor-pointer"
                                    />
                                </div>
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Animación Global</label>
                            <select
                                value={form.animationType || 'fade'}
                                onChange={(e) => setForm({ ...form, animationType: e.target.value })}
                                className="w-full border-gray-200 rounded-lg text-sm"
                            >
                                <option value="fade">Fade (Desvanecimiento)</option>
                                <option value="slide">Slide (Deslizamiento frontal)</option>
                                <option value="scale">Scale (Aumento sutil)</option>
                                <option value="bounce">Bounce (Rebote)</option>
                                <option value="flip">Flip (Giro)</option>
                                <option value="zoom">Zoom In (Acercamiento rápido)</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Logo URL (Header)</label>
                            <input
                                type="text"
                                value={form.logoUrl || ''}
                                onChange={(e) => setForm({ ...form, logoUrl: e.target.value })}
                                className="w-full border-gray-200 rounded-lg text-sm"
                            />
                        </div>
                    </div>

                    {/* TEXTOS Y PAGINAS */}
                    <div className="card p-6 flex flex-col gap-4">
                         <div className="flex items-center gap-2 mb-2 text-primary font-semibold">
                            <Sparkles size={20} />
                            <h2>Textos e Imágenes de Páginas</h2>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Texto de Inicio (Slogan/Hero)</label>
                            <textarea
                                rows="2"
                                value={form.homeText || ''}
                                onChange={(e) => setForm({ ...form, homeText: e.target.value })}
                                className="w-full border-gray-200 rounded-lg text-sm"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Imagen de Inicio URL (Banner)</label>
                            <input
                                type="text"
                                value={form.homeImageUrl || ''}
                                onChange={(e) => setForm({ ...form, homeImageUrl: e.target.value })}
                                className="w-full border-gray-200 rounded-lg text-sm"
                            />
                        </div>
                        <hr className="border-gray-100" />
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Texto Sobre Nosotros</label>
                            <textarea
                                rows="3"
                                value={form.aboutUsText || ''}
                                onChange={(e) => setForm({ ...form, aboutUsText: e.target.value })}
                                className="w-full border-gray-200 rounded-lg text-sm"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Imagen Sobre Nosotros URL</label>
                            <input
                                type="text"
                                value={form.aboutUsImageUrl || ''}
                                onChange={(e) => setForm({ ...form, aboutUsImageUrl: e.target.value })}
                                className="w-full border-gray-200 rounded-lg text-sm"
                            />
                        </div>
                    </div>
                </div>
            )}

            {/* PUBLICATIONS TAB */}
            {activeTab === 'publications' && (
                <form onSubmit={handleSavePublication} className="card p-8 max-w-2xl mx-auto">
                    <h2 className="text-xl font-bold mb-6">Añadir Nueva Publicación</h2>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Título de Publicación</label>
                            <input required type="text" value={pubForm.title} onChange={e => setPubForm({...pubForm, title: e.target.value})} className="w-full border-gray-200 rounded-lg" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">URL de Imagen Principal</label>
                            <input type="url" value={pubForm.imageUrl} onChange={e => setPubForm({...pubForm, imageUrl: e.target.value})} className="w-full border-gray-200 rounded-lg" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Contenido (Post/Noticia)</label>
                            <textarea required rows="6" value={pubForm.content} onChange={e => setPubForm({...pubForm, content: e.target.value})} className="w-full border-gray-200 rounded-lg" />
                        </div>
                        <button type="submit" disabled={saving} className="btn-primary w-full p-3 flex justify-center">
                            {saving ? 'Publicando...' : 'Subir Publicación'}
                        </button>
                    </div>
                </form>
            )}

            {/* USERS TAB */}
            {activeTab === 'users' && user?.role === 'ADMIN' && (
                <form onSubmit={handleSaveOwner} className="card p-8 max-w-xl mx-auto">
                    <h2 className="text-xl font-bold mb-6">Registrar Dueño (OWNER)</h2>
                    <p className="text-sm text-gray-500 mb-6">El rol de dueño tiene permisos administrativos pero como propietario del negocio.</p>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Nombre Completo</label>
                            <input required type="text" value={userForm.name} onChange={e => setUserForm({...userForm, name: e.target.value})} className="w-full border-gray-200 rounded-lg" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Correo Electrónico</label>
                            <input required type="email" value={userForm.email} onChange={e => setUserForm({...userForm, email: e.target.value})} className="w-full border-gray-200 rounded-lg" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Contraseña</label>
                            <input required type="password" value={userForm.password} onChange={e => setUserForm({...userForm, password: e.target.value})} className="w-full border-gray-200 rounded-lg" />
                        </div>
                        <button type="submit" disabled={saving} className="btn-primary w-full p-3 flex justify-center mt-6">
                            {saving ? 'Registrando...' : 'Crear Cuenta'}
                        </button>
                    </div>
                </form>
            )}

        </div>
    );
};

export default AdminPanel;
