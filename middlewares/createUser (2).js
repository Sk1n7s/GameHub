var User = require('../models/user').User;
module.exports = async function(req,res,next){
 try {res.locals.user = req.session.user_id ? await User.findById(req.session.user_id) : null;next();} catch(err){next(err);}
};
