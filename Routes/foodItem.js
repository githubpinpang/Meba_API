
const express = require('express');
const {getFoods, addFoods} = require("../controllers/foodItem.js");

const imageUpload = require('../Middleware/imageUpload.js');



const router = express.Router();

router.post('/API/fooditem', imageUpload.single("Image"), addFoods);

router.get('/api/foods', getFoods);

module.exports = router;
