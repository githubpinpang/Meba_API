const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");


const app = express();
const db = require("./DB/db.js");
const path = require("path");

require("dotenv").config();

const signInRouter = require('./Routes/signIn.js');
const foodRouter = require('./Routes/foodItem.js');

const cartRoutes = require("./Routes/cartRoute.js");

app.use("/API/cart", cartRoutes);

app.use(express.json());
app.use(cors());
//app.use(express.urlencoded)
app.use(cookieParser());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));


db();


app.use('/Vs',signInRouter );
app.use('/food', foodRouter);

app.use('/API/cart', cartRoutes);









const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log("App is running at port", process.env.PORT);
});