import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, Users, ChevronRight } from 'lucide-react';

import { useConfigStore } from '../store/useConfigStore';

const About = () => {
    const { config } = useConfigStore();

    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img 
                        src={config.aboutUsImageUrl || "/assets/about_hero.png"} 
                        alt="Nuestra Boutique" 
                        className="w-full h-full object-cover brightness-50"
                    />
                </div>
                <div className="relative z-10 text-center text-white px-6">
                    <motion.h1 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-5xl md:text-7xl font-bold tracking-tighter mb-4"
                    >
                        Pasión por la Moda
                    </motion.h1>
                    <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-xl md:text-2xl font-light max-w-2xl mx-auto opacity-90"
                    >
                        Definiendo el estilo contemporáneo con elegancia y exclusividad.
                    </motion.p>
                </div>
            </section>

            {/* Content Section */}
            <section className="py-24 px-6 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl font-bold mb-6 text-gray-900">Sobre Nosotros</h2>
                        <p className="text-gray-600 text-lg leading-relaxed mb-6 whitespace-pre-wrap">
                            {config.aboutUsText || 'Nuestra selección de telas y el cuidado en cada costura reflejan nuestro compromiso de ofrecer moda que no solo se viste, sino que se siente.'}
                        </p>
                    </motion.div>
                    
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="bg-gray-50 rounded-3xl p-8 border border-gray-100 shadow-sm"
                    >
                        <img 
                            src="/assets/mission_icon.png" 
                            alt="Estilo" 
                            className="w-24 h-24 mb-6 rounded-2xl shadow-lg bg-white p-4"
                        />
                        <h3 className="text-2xl font-bold mb-4">Curaduría Exclusiva</h3>
                        <p className="text-gray-600 mb-6">
                            Cada colección es una declaración de intenciones. Seleccionamos cuidadosamente diseñadores y materiales para garantizar que tu armario sea una obra de arte.
                        </p>
                        <button className="flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all">
                            Explorar Colecciones <ChevronRight size={18} />
                        </button>
                    </motion.div>
                </div>
            </section>

            {/* Mission & Vision Cards */}
            <section className="bg-gray-50 py-24 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Misión */}
                        <motion.div 
                            whileHover={{ y: -5 }}
                            className="bg-white p-12 rounded-[2rem] shadow-sm border border-gray-100"
                        >
                            <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
                                <Target size={32} />
                            </div>
                            <h3 className="text-3xl font-bold mb-4 text-gray-900">Misión Fashion</h3>
                            <p className="text-gray-600 text-lg leading-relaxed">
                                Empoderar a nuestros clientes a través del estilo, ofreciendo piezas de moda que cuentan una historia de elegancia, calidad y sostenibilidad.
                            </p>
                        </motion.div>

                        {/* Visión */}
                        <motion.div 
                            whileHover={{ y: -5 }}
                            className="bg-white p-12 rounded-[2rem] shadow-sm border border-gray-100"
                        >
                            <div className="w-16 h-16 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center mb-6">
                                <Eye size={32} />
                            </div>
                            <h3 className="text-3xl font-bold mb-4 text-gray-900">Visión de Estilo</h3>
                            <p className="text-gray-600 text-lg leading-relaxed">
                                Liderar la industria de la moda digital con colecciones exclusivas que trascienden las tendencias temporales y definen el lujo del mañana.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="py-24 px-6 text-center max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-4xl font-bold mb-4 text-gray-900">Mentes Creativas</h2>
                    <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-16">
                        Un equipo apasionado por la estética y el detalle, trabajando para que cada prenda sea perfecta para ti.
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        {[
                            { name: "Carlos Rivera", role: "Creative Director" },
                            { name: "Sofía Martínez", role: "Head of Atelier" },
                            { name: "Andrés López", role: "Styling Expert" },
                            { name: "Lucía Gómez", role: "Tailoring Specialist" }
                        ].map((member, i) => (
                            <div key={i} className="group cursor-pointer">
                                <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-4 overflow-hidden group-hover:scale-105 transition-transform duration-300">
                                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                                        <Users size={48} />
                                    </div>
                                </div>
                                <h4 className="font-bold text-gray-900">{member.name}</h4>
                                <p className="text-sm text-gray-500 font-medium">{member.role}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </section>
        </div>
    );
};

export default About;
