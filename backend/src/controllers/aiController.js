const { GoogleGenerativeAI } = require('@google/generative-ai');
const prisma = require('../utils/prisma');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

/**
 * @function processChat
 * @description Procesa el chat del usuario utilizando Gemini AI para generar respuestas conversacionales contextualizadas con los productos de la tienda.
 */
exports.processChat = async (req, res) => {
    try {
        const { messages } = req.body;
        if (!messages || !Array.isArray(messages) || messages.length === 0) {
            return res.status(400).json({ error: 'Historial de mensajes requerido' });
        }

        const userMessage = messages[messages.length - 1].text;
        
        // Formatear el historial para Gemini (excluyendo el último mensaje)
        let history = messages.slice(0, -1).map(msg => ({
            role: msg.sender === 'user' ? 'user' : 'model',
            parts: [{ text: msg.text }]
        }));

        // La API de Gemini exige que el historial comience siempre con el rol 'user'. 
        // Si el primer mensaje es del modelo (el saludo inicial), lo eliminamos del historial enviado.
        while (history.length > 0 && history[0].role === 'model') {
            history.shift();
        }

        // Obtener productos de la tienda para dárselos como contexto a la IA
        let products = [];
        try {
            products = await prisma.product.findMany({
                include: { category: true }
            });
        } catch (e) {
            products = [
                { name: 'Vestido de Noche Premium', category: { name: 'Elegante' }, description: 'Ideal para bodas y galas.' },
                { name: 'Conjunto Deportivo Tech', category: { name: 'Deportiva' }, description: 'Para gym y running.' },
                { name: 'Blazer Minimalista', category: { name: 'Formal' }, description: 'Perfecto para oficina.' },
                { name: 'Jean Urban Relax', category: { name: 'Casual' }, description: 'Comodidad diaria.' }
            ];
        }

        const productsText = products.map(p => `- ${p.name} (Categoría: ${p.category?.name || 'Varios'}): ${p.description}`).join('\n');

        const systemInstruction = `Eres un asesor de moda experto, amable y muy profesional de TIENDA.CODE, una tienda de ropa exclusiva y premium online.
Tu objetivo es ayudar a los clientes a elegir la ropa perfecta, dar consejos de estilo, atender cualquier duda de manera amigable y recomendar productos de nuestro catálogo.
Siempre mantén un tono entusiasta, servicial y de lujo.

Este es nuestro catálogo actual de productos disponibles (usa esta información real para recomendar):
${productsText}

REGLAS:
1. Si el usuario pide recomendaciones de ropa, sugiere productos específicos de nuestro catálogo mencionado arriba, detallando por qué son buena opción.
2. Si el usuario te saluda o hace preguntas generales, responde con naturalidad y cortesía.
3. Puedes conversar sobre cualquier tema, pero siempre con una actitud amable y profesional. Si es pertinente, vincula sutilmente la conversación hacia la moda y el estilo de vida de TIENDA.CODE.
4. Mantén tus respuestas relativamente concisas, claras y fáciles de leer (usan párrafos cortos y listas si es necesario).`;

        const model = genAI.getGenerativeModel({
            model: "gemini-2.5-flash",
            systemInstruction: systemInstruction,
        });

        const chat = model.startChat({
            history: history,
        });

        const result = await chat.sendMessage(userMessage);
        const responseText = result.response.text();

        res.json({ text: responseText, recommendations: [] });

    } catch (error) {
        console.error('Error en Gemini AI:', error);
        res.status(500).json({ error: 'Error procesando el chat con IA' });
    }
};
