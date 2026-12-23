var mongoose = require('mongoose');
var crypto = require('crypto');

var userSchema = new mongoose.Schema({
    username: {type: String, unique: true, required: true},
    hashedPassword: {type: String, required: true},
    salt: {type: String, required: true},
    created: {type: Date, default: Date.now}
});

userSchema.virtual('password').set(function(password) {
    this.salt = crypto.randomBytes(16).toString('hex');
    this.hashedPassword = this.encryptPassword(password);
});

userSchema.methods.encryptPassword = function(password) {
    return crypto.scryptSync(password, this.salt, 64).toString('hex');
};

userSchema.methods.checkPassword = function(password) {
    var hash = this.encryptPassword(password);
    return hash === this.hashedPassword;
};

module.exports.User = mongoose.model('User', userSchema);
