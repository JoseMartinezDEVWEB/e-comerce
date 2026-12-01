const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const bcrypt = require('bcryptjs');

async function main() {
  console.log('Iniciando seed...');

  // 1. Limpiar datos existentes
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.user.deleteMany();
  await prisma.appConfig.deleteMany();

  // 2. Crear Configuración Inicial
  await prisma.appConfig.create({
    data: {
      primaryColor: '#000000',
      secondaryColor: '#ffffff',
      animationType: 'fade',
      invoiceFormat: 'Ticket'
    }
  });

  // 3. Crear Categorías
  const catElegante = await prisma.category.create({ data: { name: 'Elegante', description: 'Ropa formal' } });
  const catDeportiva = await prisma.category.create({ data: { name: 'Deportiva', description: 'Ropa de alto rendimiento' } });
  const catCasual = await prisma.category.create({ data: { name: 'Casual', description: 'Ropa para el día a día' } });

  // 4. Crear Productos (IDs coinciden con Catalog.jsx)
  const products = [
    {
      id: '1',
      name: 'Vestido de Noche Premium',
      description: 'Vestido elegante de alta costura con diseño minimalista y corte moderno.',
      price: 299.99,
      stock: 50,
      images: ['https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=1000'],
      categoryId: catElegante.id
    },
    {
      id: '2',
      name: 'Conjunto Deportivo Tech',
      description: 'Ropa deportiva de alto rendimiento, transpirable y con estilo urbano.',
      price: 89.50,
      stock: 100,
      images: ['https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=1000'],
      categoryId: catDeportiva.id
    },
    {
      id: '3',
      name: 'Chaqueta de Cuero Urban',
      description: 'Chaqueta premium estilo casual, perfecta para cualquier ocasión.',
      price: 150.00,
      stock: 30,
      images: ['https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=1000'],
      categoryId: catCasual.id
    },
    {
      id: '4',
      name: 'Blazer Minimalista',
      description: 'Corte perfecto y materiales de primera calidad.',
      price: 180.00,
      stock: 40,
      images: ['https://images.unsplash.com/photo-1548142813-c348350df52b?auto=format&fit=crop&q=80&w=1000'],
      categoryId: catElegante.id
    }
  ];

  for (const p of products) {
    await prisma.product.create({ data: p });
  }

  // 5. Crear Usuario Admin
  const hashedPassword = await bcrypt.hash('admin123', 10);
  await prisma.user.create({
    data: {
      email: 'admin@tienda.com',
      password: hashedPassword,
      name: 'Admin Global',
      role: 'ADMIN'
    }
  });

  console.log('Seed terminado exitosamente.');
}

main()
  .catch((e) => {
    console.error('Error en seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
