const mongoose = require("mongoose");

const db = async () => {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/Meba");
console.log("Database Connected !");
    } catch (error) {
        console.log("DDB Error ", error);
        process.exit(1);
    }
}

module.exports = db;