const Food = require("../Models/foodItems.js");

const getFoods = async (req, res) => {
    try {
         const all = await Food.find();


        if (all.length === 0) {
            return res.status(200).json({
                message: "No food items found.",
                foods: []
            });
        }


         return res.status(200).json(all);

    } catch (error) {
       res.status(500).json({error: "There is no registered Food Item"}); 
    }
   
}

const addFoods = async (req, res) => {
    const {Name, Price, Category} = req.body;

    try {
        const newFood = await Food.create({
            Name, 
            Price, 
            Category, 
            Image : req.file.filename
        });

       return res.status(200).json({message: 'Food is added',
            food: newFood
        });
    } catch (error) {
       return res.status(500).json({error: "can not add food"}) ;
    }
}

module.exports = { getFoods,
                   addFoods
};