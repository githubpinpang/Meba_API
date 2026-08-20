const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({

    customer: {
    type: mongoose.Schema.Types.ObjectId,
    ref:"User"
    },

    Item: [{
        food:{
            type: mongoose.Schema.Types.ObjectId,
            ref: "Food"
        },
        quantity:Number,
        price: Number
    }],

  totalAmount: Number,

    deliveryAddress: String,

    status: {
        type: String,
        enum: [
            "pending",
            "accepted",
            "preparing",
            "out_for_delivery",
            "delivered",
            "cancelled"
        ],
        default: "pending"
    }  
},
{timeseries:true}
);

module.exports = mongoose.model("Order", orderSchema);