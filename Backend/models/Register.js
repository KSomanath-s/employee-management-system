const mongoose = require('mongoose');

const registerSchema = new mongoose.Schema({
    firstname: String,
    lastname: String,
    username: String,
    email: String,
    phone: String,
    gender: String,
    // profileimage: String,
    password: String,
    confirmpassword: String,
    created_at: Date,
    updated_at: Date,
})
module.exports = mongoose.model("Register", registerSchema)