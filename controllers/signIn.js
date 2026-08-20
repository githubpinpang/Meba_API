const {User} = require("../Models/users.js");
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const cookieParser = require('cookie-parser');



const signUp = async (req, res) => {
const {Email, Password, role} = req.body;

try {
const existingEmail = await User.findOne({Email});

if(existingEmail){
   return res.json("Email already Exists");
}


    const hashedPw = await bcrypt.hash(Password, 10);
    const newUser = await User.create({Email,
        Password: hashedPw, role
            })
     return res.status(201).json(newUser);

} catch (error) {
   res.status(400).json({error: "server error"});

}
}

const getUsers = async (req, res) =>{
    try {
        const allUsers = await User.find();
        res.json(allUsers);
    } catch (error) {
       res.status(400).json({error: "No user found"}); 
    }
}

const getAdmins = async(req, res) =>{
        try {
        const admins = await User.find(
            { role: "admin" },
            {Password: 0}

        );

        res.status(200).json(admins);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch admins",
            error: error.message,
        });
    }
}

const logIn = async (req, res) => {
    const {Email, Password} = req.body;
    try {
        const emailExist = await User.findOne({Email});
        if(!emailExist){
            return res.status(400).json({message: "Not exist"});
        }

        const pass = await bcrypt.compare(Password, emailExist.Password);
        if(!pass){
            return res.status(400).json({message: "Not exist"}); 
        }
    const token = jwt.sign({Email: emailExist.Email},
                      process.env.SECRET,
                       { expiresIn: "1d"}

                       );
                       
    res.cookie("token", token, {
    httpOnly: true,
    sameSite: "strict",
   
    maxAge: 24 * 60 * 60 * 1000
});
                      
    return res.status(200).json({message: "login success",
        token,
         User: {
           id: emailExist._id,
           Email: emailExist.Email,
           role: emailExist.role
    }
    });                   

    } catch (error) {
         res.status(500).json({ error: "Server error" });

    }
}

const logOut =  (req, res) => {
    
    res.clearCookie("token",
         { httpOnly: true,
    sameSite: "strict",
 }
    );

    return res.status(200).json({message: "Logged Out"})
    

}

module.exports = {signUp,
getUsers,
logIn,
logOut,
getAdmins
};

