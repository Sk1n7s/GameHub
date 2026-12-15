var express = require('express');
var router = express.Router();
var User = require('../models/user').User;
router.get('/',function(req,res){res.render('index',{title:'Главная',counter:req.session.counter});});
router.get('/games',function(req,res){res.render('catalog',{title:'Каталог',query:String(req.query.q || ''),genre:String(req.query.genre || '')});});
router.get('/genres',function(req,res){res.render('genres',{title:'Жанры'});});
router.get('/reviews',function(req,res){res.render('reviews',{title:'Обзоры'});});
router.get('/profile',require('../middlewares/checkAuth'),function(req,res){res.render('profile',{title:'Профиль',counter:req.session.counter});});
router.get('/logreg',function(req,res){res.render('logreg',{title:'Вход',error:null});});
router.post('/logreg',async function(req,res,next){
 try {
  var username = String(req.body.username || '').trim();
  var password = String(req.body.password || '');
  if(!username || !password || username.length>50 || password.length>128) return res.render('logreg',{title:'Вход',error:'Проверьте имя и пароль'});
  var users = await User.find({username:username});
  var user;
  if(!users.length){user = new User({username:username,password:password});await user.save();}
  else {user=users[0];if(!user.checkPassword(password)) return res.render('logreg',{title:'Вход',error:'Пароль неверный'});}
  req.session.regenerate(function(err){if(err)return next(err);req.session.user_id=user._id;req.session.save(function(err){if(err)return next(err);res.redirect('/');});});
 } catch(err){next(err);}
});
router.post('/logout',function(req,res,next){req.session.destroy(function(err){if(err)return next(err);res.clearCookie('connect.sid');res.redirect('/');});});
module.exports = router;
