var router=require('express').Router();
var Game=require('../models/game').Game;
router.get('/:nick',require('../middlewares/checkAuth'),async function(req,res,next){try{var game=await Game.findOne({nick:req.params.nick});if(!game)return res.status(404).render('error',{title:'404',message:'Игра не найдена'});res.render('game',{title:game.title,game:game});}catch(err){next(err);}});
module.exports=router;
