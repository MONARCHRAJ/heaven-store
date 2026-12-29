const Product=require('../models/Product');
const sample=[{name:'Everyday Oversized Tee',category:'Men',price:899,compareAtPrice:1199,stock:20,image:'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85',description:'An easy everyday cotton essential.'},{name:'Relaxed Linen Shirt',category:'Men',price:1499,compareAtPrice:1899,stock:12,image:'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=900&q=85',description:'A relaxed shirt for effortless days.'},{name:'Minimal Everyday Top',category:'Women',price:999,compareAtPrice:1299,stock:16,image:'https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=900&q=85',description:'A versatile wardrobe staple.'},{name:'Wide Leg Trousers',category:'Women',price:1799,compareAtPrice:2199,stock:10,image:'https://images.unsplash.com/photo-1789110853687-71692f0e86be?auto=format&fit=crop&fm=jpg&ixid=NHwxMjA3fDA%3D&ixlib=rb-4.1.0&q=60&w=1200',description:'Comfortable, easy-fit trousers.'}];
async function seedProducts(){
 if(await Product.countDocuments()===0){await Product.insertMany(sample);console.log('Inserted sample HEAVEN products');return;}
 // Repair the original sample trousers image for existing local databases without
 // changing any other product or overwriting an image uploaded by the admin.
 await Product.updateOne(
  {name:'Wide Leg Trousers'},
  {$set:{image:'https://image.hm.com/assets/hm/f0/b0/f0b05c6c83552b0d38ef6f0d58daa94302ebfd33.jpg?imwidth=2160'}}
 );nst Product=require('../models/Product');
const sample=[{name:'Everyday Oversized Tee',category:'Men',price:899,compareAtPrice:1199,stock:20,image:'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85',description:'An easy everyday cotton essential.'},{name:'Relaxed Linen Shirt',category:'Men',price:1499,compareAtPrice:1899,stock:12,image:'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=900&q=85',description:'A relaxed shirt for effortless days.'},{name:'Minimal Everyday Top',category:'Women',price:999,compareAtPrice:1299,stock:16,image:'https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=900&q=85',description:'A versatile wardrobe staple.'},{name:'Wide Leg Trousers',category:'Women',price:1799,compareAtPrice:2199,stock:10,image:'https://images.unsplash.com/photo-1789110853687-71692f0e86be?auto=format&fit=crop&fm=jpg&ixid=NHwxMjA3fDA%3D&ixlib=rb-4.1.0&q=60&w=1200',description:'Comfortable, easy-fit trousers.'}];
async function seedProducts(){
 if(await Product.countDocuments()===0){await Product.insertMany(sample);console.log('Inserted sample HEAVEN products');return;}
 // Repair the original sample trousers image for existing local databases without
 // changing any other product or overwriting an image uploaded by the admin.
 await Product.updateOne(
  {name:'Wide Leg Trousers',image:{$in:[
   'https://assets.st-note.com/img/1768030682-z4bDimgjTyUL95uKRskYlvE7.png?width=1200',
   'https://cdn.shopify.com/s/files/1/0382/2397/0444/files/FR24WV3004W50901-L20-1_9ee5decb-0d5e-4433-a78b-731a0c924de5.jpg?v=1728236642&width=2048',
   'https://images.unsplash.com/photo-1789110853687-71692f0e86be?auto=format&fit=crop&fm=jpg&ixid=NHwxMjA3fDA%3D&ixlib=rb-4.1.0&q=60&w=1200',
   'https://images.unsplash.com/photo-1789110853687-71692f0e86be?auto=format&fit=crop&fm=jpg&ixid=NHwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=85&w=1200'
  ]}},
  {$set:{image:'https://images.unsplash.com/photo-1789110853687-71692f0e86be?auto=format&fit=crop&fm=jpg&ixid=NHwxMjA3fDA%3D&ixlib=rb-4.1.0&q=60&w=1200'}}
 );
}
module.exports={seedProducts};
