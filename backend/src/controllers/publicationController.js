const prisma = require('../utils/prisma');

/**
 * @function getPublications
 * @description Obtiene la lista de publicaciones para el catálogo/blog.
 */
exports.getPublications = async (req, res) => {
    try {
        const publications = await prisma.publication.findMany({
            orderBy: { createdAt: 'desc' },
            include: { author: { select: { name: true } } }
        });
        res.json(publications);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener publicaciones' });
    }
};

/**
 * @function createPublication
 * @description Crea una nueva publicación (solo ADMIN/OWNER).
 */
exports.createPublication = async (req, res) => {
    try {
        const { title, content, imageUrl } = req.body;
        const publication = await prisma.publication.create({
            data: {
                title, 
                content, 
                imageUrl, 
                authorId: req.user.userId
            }
        });
        res.status(201).json({ mensaje: 'Publicación creada con éxito', publication });
    } catch (error) {
        res.status(500).json({ error: 'Error al crear publicación', detalles: error.message });
    }
};
