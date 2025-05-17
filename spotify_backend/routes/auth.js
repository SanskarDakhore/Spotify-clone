const express = require("express");
const router = express.Router();
const user = require("../models/User");
const bcrypt = require("bcrypt");
const getToken = require("../utils/helpers")




//this POST route will hepl to register a user

router.post("/register",async(req, res)=>{
    //This code is run when the / register api is called as POST request
    // My req body will be of the format [email,password,firstName,lastName,username]

    const { email, password, firstName, lastName, userName} =req.body;

    //step 2 : Does the user already exist with the email id ? If yes , we throw error.

    const user = UserActivation.findOne({email : email});

    if(user){
        return res
        .status(403)
        .json({error:"A user with this email already exist"})
    }
    //This is a valid request 
    //step 3: Create a new user in the DB
    //step 3.1 : we do not store password in plain text
    const hashedPassword = bcrypt.hash(password , 10)
    const newUserData = { 
            email,
            password : hashedPassword,
            firstName,
            lastName, 
            userName};
    const newUser = await user.create(newUserData);

    //step 4: We want to creaye a token to reyurn to the user 

    const token = await getToken(email, newUser);

    //step 5 : RETURN THE RESULT TO THE USER    

    const userToReturn = {...newUser.toJSON(), token};

    delete userToReturn.password;
    res.status(200).json.json(userToReturn);

})

