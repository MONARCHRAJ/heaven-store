require('dotenv').config();
const mongoose=require('mongoose');
const bcrypt=require('bcryptjs');
const User=require('../models/User');
(async()=>{try{if(!process.env.MONGODB_URI||!process.env.ADMIN_EMAIL||!process.env.ADMIN_PASSWORD)throw new Error('Set MONGODB_URI, ADMIN_EMAIL, and ADMIN_PASSWORD in backend/.env first.');if(process.env.ADMIN_PASSWORD.length<12)throw new Error('ADMIN_PASSWORD must be at least 12 characters.');await mongoose.connect(process.env.MONGODB_URI);const email=process.env.ADMIN_EMAIL.toLowerCase().trim();const password=await bcrypt.hash(process.env.ADMIN_PASSWORD,12);const user=await User.findOneAndUpdate({email},{name:'HEAVEN Admin',email,password,role:'admin'},{upsert:true,new:true,setDefaultsOnInsert:true});console.log('Admin account ready:',user.email);}catch(e){console.error(e.message);process.exitCode=1;}finally{await mongoose.disconnect();}})();
