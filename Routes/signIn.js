const {signUp, getUsers, logIn, logOut, getAdmins} = require("../controllers/signIn.js");
const express = require('express');

const router = express.Router();

router.post('/API/signup', signUp);

router.get('/API/customers',getUsers);

router.post('/API/login', logIn);

router.post('/API/logout', logOut);

router.get('/API/admins', getAdmins);

module.exports = router;