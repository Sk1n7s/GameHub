var mongoose=require('mongoose');
var schema=new mongoose.Schema({title:String,nick:{type:String,unique:true,required:true},appId:Number,avatar:String,banner:String,genre:String,developer:String,year:Number,desc:String,review:String,cpu:String,gpu:String,ram:String,disk:String});
module.exports.Game=mongoose.model('Game',schema,'games');
