import dotenv from 'dotenv';
dotenv.config();

import '../config/db.js';
import Product from '../models/Product.js';
import fs from 'fs';
import path from 'path';

function mapMockToProduct(mock) {
  return {
    name: mock.name,
    description: mock.description || '',
    price: mock.price,
    originalPrice: mock.originalPrice,
    image: mock.image,
    category: mock.category,
    rating: mock.rating || 0,
    reviewCount: mock.reviewCount || 0,
    inStock: mock.inStock !== false,
    featured: mock.featured === true,
  };
}

async function run() {
  try {
    const mockPath = path.resolve(process.cwd(), '../E-commerce-Mobile-App/src/data/mockData.ts');
    const raw = fs.readFileSync(mockPath, 'utf-8');

    const arrayMatch = raw.match(/export const mockProducts:[\s\S]*?=\s*(\[[\s\S]*?\]);/);
    if (!arrayMatch) throw new Error('Could not parse mockProducts array from mockData.ts');

    const jsonish = arrayMatch[1]
      .replace(/(\w+):/g, '"$1":')
      .replace(/'(.*?)'/g, '"$1"')
      .replace(/,(\s*\])/g, '$1');

    const parsed = JSON.parse(jsonish);
    const docs = parsed.map(mapMockToProduct);

    await Product.deleteMany({});
    await Product.insertMany(docs);
    console.log(`Seeded ${docs.length} products.`);
    process.exit(0);
  } catch (err) {
    console.error('Seeding failed:', err.message);
    process.exit(1);
  }
}

run();


