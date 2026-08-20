const jwt = require("jsonwebtoken");
const bcrypt = require('bcrypt');

const auth = (req, res, next) => {
    const token = req.cookie.token;
    
    if(!token){
       return res.status(400).json({message: "No token"});
    }

    try {
         const decoded = jwt.verify(token, process.env.SECRET);
       return res.status(200).json({message: "Token verified"});
       req.user = decoded;
       next();

    } catch (error) {
        res.status(500).json({error: message.error});
    }
       
}

module.exports = auth;
