module.exports = function(req,res,next){
 if(!res.locals.user) res.redirect('/logreg');
 else next();
};
