const prisma = require('../utils/prisma');

/**
 * @function getAppConfig
 * @description Obtiene la configuración visual actual de la aplicación.
 */
exports.getAppConfig = async (req, res) => {
    try {
        if (!prisma) throw new Error('Prisma no inicializado');
        const config = await prisma.appConfig.findFirst();
        if (!config) {
            return res.json({
                primaryColor: "#000000",
                secondaryColor: "#ffffff",
                animationType: "fade",
                logoUrl: null,
                bannerUrl: null,
                invoiceFormat: "Ticket",
                appName: "MI TIENDA",
                homeImageUrl: null,
                aboutUsImageUrl: null,
                homeText: "Bienvenido a la mejor experiencia de compras.",
                aboutUsText: "Somos una tienda dedicada a ofrecer lo mejor."
            });
        }
        res.json(config);
    } catch (error) {
        console.warn('Usando configuración por defecto (DB no conectada)');
        res.json({
            primaryColor: "#000000",
            secondaryColor: "#ffffff",
            animationType: "fade",
            logoUrl: null,
            bannerUrl: null,
            invoiceFormat: "Ticket",
            appName: "MI TIENDA",
            homeImageUrl: null,
            aboutUsImageUrl: null,
            homeText: "Bienvenido a la mejor experiencia de compras.",
            aboutUsText: "Somos una tienda dedicada a ofrecer lo mejor."
        });
    }
};

/**
 * @function updateAppConfig
 * @description Actualiza o crea la configuración visual (Solo OWNER/ADMIN).
 */
exports.updateAppConfig = async (req, res) => {
    try {
        const { primaryColor, secondaryColor, animationType, logoUrl, bannerUrl, invoiceFormat, appName, homeImageUrl, aboutUsImageUrl, homeText, aboutUsText } = req.body;

        const existingConfig = await prisma.appConfig.findFirst();

        let config;
        if (existingConfig) {
            config = await prisma.appConfig.update({
                where: { id: existingConfig.id },
                data: { primaryColor, secondaryColor, animationType, logoUrl, bannerUrl, invoiceFormat, appName, homeImageUrl, aboutUsImageUrl, homeText, aboutUsText }
            });
        } else {
            config = await prisma.appConfig.create({
                data: { primaryColor, secondaryColor, animationType, logoUrl, bannerUrl, invoiceFormat, appName, homeImageUrl, aboutUsImageUrl, homeText, aboutUsText }
            });
        }

        res.json({ mensaje: 'Configuración actualizada con éxito', config });
    } catch (error) {
        res.status(500).json({ error: 'Error al actualizar la configuración', detalles: error.message });
    }
};
