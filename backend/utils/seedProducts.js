const Product = require('../models/Product');

const TROUSERS_IMAGE = 'https://image.hm.com/assets/hm/f0/b0/f0b05c6c83552b0d38ef6f0d58daa94302ebfd33.jpg?imwidth=2160';

const sample = [
  {
    name: 'Everyday Oversized Tee',
    category: 'Men',
    price: 899,
    compareAtPrice: 1199,
    stock: 20,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85',
    description: 'An easy everyday cotton essential.'
  },
  {
    name: 'Relaxed Linen Shirt',
    category: 'Men',
    price: 1499,
    compareAtPrice: 1899,
    stock: 12,
    image: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=900&q=85',
    description: 'A relaxed shirt for effortless days.'
  },
  {
    name: 'Minimal Everyday Top',
    category: 'Women',
    price: 999,
    compareAtPrice: 1299,
    stock: 16,
    image: 'https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=900&q=85',
    description: 'A versatile wardrobe staple.'
  },
  {
    name: 'Wide Leg Trousers',
    category: 'Women',
    price: 1799,
    compareAtPrice: 2199,
    stock: 10,
    image: TROUSERS_IMAGE,
    description: 'Comfortable, easy-fit trousers.'
  }
];

async function seedProducts() {
  if (await Product.countDocuments() === 0) {
    await Product.insertMany(sample);
    console.log('Inserted sample HEAVEN products');
    return;
  }

  // Keep the sample trousers image consistent in existing local databases.
  await Product.updateOne(
    { name: 'Wide Leg Trousers' },
    { $set: { image: TROUSERS_IMAGE } }
  );
}

module.exports = { seedProducts };
