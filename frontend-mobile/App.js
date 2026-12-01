import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, ScrollView, Image, TouchableOpacity, SafeAreaView, Dimensions } from 'react-native';
import { useConfigStore } from './store/useConfigStore';
import { StatusBar } from 'expo-status-bar';

const { width } = Dimensions.get('window');

/**
 * @component AboutUsView
 * @description Vista premium de Sobre Nosotros para la versión móvil.
 */
const AboutUsView = ({ onBack, primaryColor }) => (
    <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.heroAbout}>
            <Image 
                source={require('./assets/about_hero.png')} 
                style={styles.heroImage}
                resizeMode="cover"
            />
            <View style={styles.heroOverlay}>
                <Text style={styles.heroTitleAbout}>Pasión Fashion</Text>
            </View>
        </View>

        <View style={styles.contentSection}>
            <Text style={styles.sectionTitle}>Nuestra Herencia</Text>
            <Text style={styles.paragraph}>
                TIENDA.CODE comenzó como un atelier dedicado a la elegancia. Hoy, somos líderes en moda digital, ofreciendo prendas que fusionan tradición y vanguardia.
            </Text>

            <Text style={styles.sectionTitle}>Misión de Estilo</Text>
            <Text style={styles.paragraph}>
                Empoderar a través del estilo, ofreciendo piezas que cuentan una historia de elegancia, calidad y sostenibilidad en cada costura.
            </Text>

            <Text style={styles.sectionTitle}>Visión del Mañana</Text>
            <Text style={styles.paragraph}>
                Liderar la industria con colecciones exclusivas que trascienden las tendencias y definen el lujo contemporáneo a nivel global.
            </Text>

            <View style={styles.missionCard}>
                <Image 
                    source={require('./assets/mission_icon.png')} 
                    style={styles.iconImage}
                />
                <Text style={styles.cardTitle}>Curaduría de Moda</Text>
                <Text style={styles.cardText}>
                    Seleccionamos cuidadosamente cada material para garantizar que tu armario sea una obra de arte.
                </Text>
            </View>

            <TouchableOpacity 
                style={[styles.backButton, { borderColor: primaryColor }]} 
                onPress={onBack}
            >
                <Text style={[styles.backButtonText, { color: primaryColor }]}>Volver a la Tienda</Text>
            </TouchableOpacity>
        </View>
    </ScrollView>
);

/**
 * @component AIAgentView
 * @description Vista del Agente de IA para orientación personalizada en móvil.
 */
const AIAgentView = ({ onBack, primaryColor }) => {
    const [messages, setMessages] = useState([
        { id: 1, text: "¡Hola! Soy tu asistente de moda personal. ¿En qué puedo ayudarte hoy?", sender: 'ai' }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);

    const handleSend = async () => {
        if (!input.trim() || isTyping) return;

        const userMsg = { id: Date.now(), text: input, sender: 'user' };
        
        setMessages(prev => {
            const newHistory = [...prev, userMsg];
            fetchAIResponse(newHistory);
            return newHistory;
        });
        
        setInput('');
    };

    const fetchAIResponse = async (historyToSend) => {
        setIsTyping(true);
        try {
            // En un entorno real usaríamos la URL base correcta configurada
            const response = await axios.post('http://localhost:4000/api/ai/chat', { messages: historyToSend });
            const aiMsg = {
                id: Date.now() + 1,
                text: response.data.text,
                sender: 'ai'
            };
            setMessages(prev => [...prev, aiMsg]);
        } catch (error) {
            setMessages(prev => [...prev, { id: Date.now() + 1, text: "Hubo un error al conectar. ¿Podrías intentar de nuevo?", sender: 'ai' }]);
        } finally {
            setIsTyping(false);
        }
    };

    return (
        <View style={{ flex: 1, backgroundColor: '#f8f9fa' }}>
            <ScrollView contentContainerStyle={{ padding: 20 }}>
                {messages.map((msg) => (
                    <View key={msg.id} style={{
                        alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                        backgroundColor: msg.sender === 'user' ? primaryColor : '#fff',
                        padding: 15,
                        borderRadius: 15,
                        marginBottom: 10,
                        maxWidth: '85%',
                        elevation: 2,
                    }}>
                        <Text style={{ color: msg.sender === 'user' ? '#fff' : '#333', fontSize: 14 }}>{msg.text}</Text>
                    </View>
                ))}
                {isTyping && (
                    <Text style={{ fontStyle: 'italic', color: '#999', fontSize: 12 }}>La IA está escribiendo...</Text>
                )}
            </ScrollView>
            <View style={{ padding: 15, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#eee', flexDirection: 'row', gap: 10 }}>
                <View style={{ flex: 1, backgroundColor: '#f0f0f0', borderRadius: 10, paddingHorizontal: 15, justifyContent: 'center' }}>
                    <Text style={{ color: '#666' }}>Escribe tu pregunta...</Text>
                </View>
                <TouchableOpacity onPress={handleSend} style={{ backgroundColor: primaryColor, p: 10, borderRadius: 10, width: 45, height: 45, alignItems: 'center', justifyContent: 'center' }}>
                    <Text style={{ color: '#fff', fontWeight: 'bold' }}>&gt;</Text>
                </TouchableOpacity>
            </View>
            <TouchableOpacity onPress={onBack} style={{ margin: 20, alignItems: 'center' }}>
                <Text style={{ color: primaryColor, fontWeight: 'bold' }}>Volver al Menú</Text>
            </TouchableOpacity>
        </View>
    );
};

export default function App() {
    const { config, fetchConfig } = useConfigStore();
    const [view, setView] = useState('home');

    useEffect(() => {
        // En un entorno real, fetchConfig se conectaría a la IP de la máquina local o servidor
        // fetchConfig(); 
    }, []);

    const primaryColor = config?.primaryColor || '#000';

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: '#fff' }]}>
            <StatusBar style="auto" />

            {/* Navbar Móvil */}
            <View style={styles.navbar}>
                <TouchableOpacity onPress={() => setView('home')}>
                    <Text style={[styles.logo, { color: primaryColor }]}>TIENDA.CODE</Text>
                </TouchableOpacity>
                <View style={{ flexDirection: 'row', gap: 15 }}>
                    <TouchableOpacity onPress={() => setView('about')}>
                        <Text style={[styles.navText, view === 'about' && { fontWeight: 'bold', color: primaryColor }]}>Nosotros</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => setView('ai')}>
                        <Text style={[styles.navText, view === 'ai' && { fontWeight: 'bold', color: primaryColor }]}>IA Chat</Text>
                    </TouchableOpacity>
                </View>
            </View>

            {view === 'home' ? (
                <ScrollView contentContainerStyle={styles.scrollContent}>
                    {/* ... (Home code) */}
                    {/* Hero Mobile */}
                    <View style={styles.hero}>
                        <Text style={styles.heroTitle}>Elegancia en cada detalle</Text>
                        <Text style={styles.heroSub}>Nueva Colección 2026</Text>
                        <TouchableOpacity style={[styles.button, { backgroundColor: primaryColor }]}>
                            <Text style={styles.buttonText}>Ver Catálogo</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Placeholder de Catálogo */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Tendencias</Text>
                        <div className="grid">
                            <Text style={styles.placeholderText}>Cargando productos premium...</Text>
                        </div>
                    </View>
                </ScrollView>
            ) : view === 'about' ? (
                <AboutUsView onBack={() => setView('home')} primaryColor={primaryColor} />
            ) : (
                <AIAgentView onBack={() => setView('home')} primaryColor={primaryColor} />
            )}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    navbar: {
        padding: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    logo: {
        fontSize: 18,
        fontWeight: '900',
        letterSpacing: 1,
    },
    navLink: {
        padding: 5,
    },
    navText: {
        fontSize: 14,
        color: '#666',
    },
    scrollContent: {
        paddingBottom: 40,
    },
    hero: {
        padding: 30,
        backgroundColor: '#f9f9f9',
        alignItems: 'center',
        marginBottom: 20,
    },
    heroTitle: {
        fontSize: 32,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 10,
    },
    heroSub: {
        fontSize: 16,
        color: '#666',
        marginBottom: 20,
    },
    button: {
        paddingHorizontal: 30,
        paddingVertical: 15,
        borderRadius: 12,
    },
    buttonText: {
        color: '#fff',
        fontWeight: '600',
    },
    section: {
        padding: 20,
    },
    sectionTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 15,
        color: '#111',
    },
    placeholderText: {
        color: '#999',
        fontStyle: 'italic',
    },
    // Estilos de About Us
    heroAbout: {
        height: 250,
        width: '100%',
        position: 'relative',
    },
    heroImage: {
        width: '100%',
        height: '100%',
    },
    heroOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.4)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    heroTitleAbout: {
        color: '#fff',
        fontSize: 36,
        fontWeight: '800',
    },
    contentSection: {
        padding: 25,
    },
    paragraph: {
        fontSize: 16,
        lineHeight: 24,
        color: '#444',
        marginBottom: 25,
    },
    missionCard: {
        backgroundColor: '#f8f9fa',
        borderRadius: 20,
        padding: 20,
        marginTop: 10,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#eee',
    },
    iconImage: {
        width: 60,
        height: 60,
        borderRadius: 12,
        marginBottom: 15,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 8,
    },
    cardText: {
        textAlign: 'center',
        color: '#666',
        lineHeight: 20,
    },
    backButton: {
        marginTop: 40,
        padding: 15,
        borderRadius: 12,
        borderWidth: 1,
        alignItems: 'center',
    },
    backButtonText: {
        fontWeight: '600',
    }
});
