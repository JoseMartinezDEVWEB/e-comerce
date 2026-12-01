const prisma = require('../utils/prisma');

/**
 * @function createOrder
 * @description Crea una orden a partir del carrito y retorna una factura en el formato configurado
 */
exports.createOrder = async (req, res) => {
    try {
        const { items, totalAmount } = req.body;
        const userId = req.user?.userId || null; // Reemplazamos req.user.id por req.user.userId para consistencia con authController.js

        if (!items || items.length === 0) {
            return res.status(400).json({ error: 'El carrito está vacío' });
        }

        // Preparar datos de la orden
        const orderData = {
            totalAmount,
            status: 'PENDING',
            items: {
                create: items.map(item => ({
                    productId: item.id,
                    quantity: item.quantity,
                    price: item.price
                }))
            }
        };

        // Solo incluir userId si existe (para evitar P2003 con null en algunas configuraciones)
        if (userId) {
            orderData.userId = userId;
        }

        // Crear la orden
        const order = await prisma.order.create({
            data: orderData,
            include: { items: { include: { product: true } } }
        });

        // Obtener formato de factura configurado
        const config = await prisma.appConfig.findFirst();
        const invoiceFormat = config?.invoiceFormat || 'Ticket';

        let invoiceContent = '';
        if (invoiceFormat === 'Ticket') {
            invoiceContent = `--- TICKET DE COMPRA ---\nOrden: ${order.id}\nCliente: ${userId ? 'Registrado' : 'Invitado'}\nTotal: $${totalAmount}\n`;
            order.items.forEach(i => {
                invoiceContent += `${i.quantity}x ${i.product.name} - $${i.price * i.quantity}\n`;
            });
            invoiceContent += `------------------------\n`;
        } else if (invoiceFormat === 'Detallada') {
            invoiceContent = `================ FACTURA DETALLADA ================\n`;
            invoiceContent += `Orden ID: ${order.id}\nFecha: ${order.createdAt}\nCliente: ${userId || 'Invitado'}\n\nDetalles:\n`;
            order.items.forEach(i => {
                invoiceContent += `[SKU: ${i.product.sku || 'N/A'}] ${i.product.name} | Cantidad: ${i.quantity} | Unitario: $${i.price} | Subtotal: $${i.price * i.quantity}\n`;
            });
            invoiceContent += `\nTotal a Pagar: $${totalAmount}\n===================================================\n`;
        } else {
            // Formato 'Simple' o defecto
            invoiceContent = `Factura Simple - Orden ${order.id}\nImporte Total: $${totalAmount}\nGracias por su compra!`;
        }

        res.status(201).json({
            mensaje: 'Orden creada exitosamente',
            order,
            invoice: invoiceContent
        });
    } catch (error) {
        console.error('Error al crear orden:', error);
        res.status(500).json({ error: 'Error al procesar la compra', detalles: error.message });
    }
};
