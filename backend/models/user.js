const mongoose = require("mongoose");

const userSchema = mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: true,
        minlength: 6,
        trim: true
    },
    age: {
        type: Number,
        required: true,
        min: 18
    },
    role:{
        type: String,
        default: "user"
    },
    profilePhotoKey:{
        type: String,
        default: null
    },
       
})
module.exports = mongoose.model("User", userSchema);