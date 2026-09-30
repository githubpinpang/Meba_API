const Cart = require("../models/Cart");

const addToCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const { foodId } = req.body;

    // Check if foodId was provided
    if (!foodId) {
      return res.status(400).json({
        message: "Food ID is required"
      });
    }

    // Find user's cart
    let cart = await Cart.findOne({ user: userId });

    // If cart doesn't exist, create one
    if (!cart) {
      cart = new Cart({
        user: userId,
        Item: [
          {
            food: foodId,
            quantity: 1
          }
        ]
      });

      await cart.save();

      return res.status(201).json({
        message: "Food added to cart",
        cart
      });
    }

    // Check whether food already exists in cart
    const existingItem = cart.Item.find(
      item => item.food.toString() === foodId
    );

    if (existingItem) {
      // Increase quantity
      existingItem.quantity += 1;
    } else {
      // Add new food
      cart.Item.push({
        food: foodId,
        quantity: 1
      });
    }

    await cart.save();

    res.status(200).json({
      message: "Food added to cart",
      cart
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to add food to cart",
      error: error.message
    });
  }
};

module.exports = {
  addToCart
};