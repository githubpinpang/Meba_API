
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
 fullname: {
    type : String,
   //  required: true
 },
 Phone:{
    type:Number,
   //  required: true
 },
 Email:{
    type: String,
    required: true
 },
 Password:{
    type: String,
    required: true
 },
 
 role: {
        type: String,
        enum: ["customer", "admin"],
        default: "customer"
    }
 
},
   { timestamps:true}
 
);

const User = mongoose.model("User", userSchema);
module.exports = {User};