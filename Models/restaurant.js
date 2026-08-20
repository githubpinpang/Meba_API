const mongoose = require("mongoose");

const restSchema = new mongoose.Schema({
Name:{
    type: String,
    required:true
},
Address: String,
Phone: String,
Image: String,
Owner: {
     type: mongoose.Schema.Types.ObjectId,
    ref: "User"


},
},
{timestamps:true}
);

module.exports = mongoose.model("Restaurant", restSchema);