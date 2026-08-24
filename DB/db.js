const mongoose = require("mongoose");

const db = async () => {
    try {
// await mongoose.connect("mongodb://127.0.0.1:27017/Meba");
 await mongoose.connect("mongodb+srv://zionpinpang_db_user:VXxC1dZ6zf0s51jD@cluster0.h6sukqv.mongodb.net/Meba?appName=Cluster0"); 
       console.log("Database Connected !");
    } catch (error) {
        console.log("DDB Error ", error);
        process.exit(1);
    }
}

module.exports = db;