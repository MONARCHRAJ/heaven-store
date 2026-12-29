const mongoose = require('mongoose');
const schema = new mongoose.Schema({name:{type:String,required:true,trim:true},description:{type:String,default:''},category:{type:String,enum:['Men','Women'],required:true},price:{type:Number,required:true,min:0},compareAtPrice:{type:Number,default:0},image:{type:String,default:''},stock:{type:Number,default:0,min:0},sizes:{type:[String],default:['S','M','L','XL','XXL']},active:{type:Boolean,default:true}},{timestamps:true});
module.exports = mongoose.model('Product',schema);
