
const mongoose = require("mongoose");

const foodItem = new mongoose.Schema({

    Name:{
type: String,
required:true
    },
    Description: String,

   Price:{
    type: Number,
    required:true
   },
    Category: {
    type: String,
    required:true
   },
   
    Image: {
        type: String,
        required: true
    },
   category:String,
   
    Restaurant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Restaurant",
    },
 },
{timestamps:true}
);

module.exports = mongoose.model("Food", foodItem);