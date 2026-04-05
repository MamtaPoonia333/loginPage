const express = require('express');
const userModel = require('../model/user.model');
const jwt = require('jsonwebtoken');
const authRouter = express.Router();
authRouter.post('/register',async(req ,res)=>{
    const {name , email , password}= req.body;
    const user = await userModel.create({name , email , password});
    const token = jwt.sign({id:user._id} ,process.env.JWT_KEY);
    res.cookie("jwt_token", token, { httpOnly: true });
    res.status(201).json({
        message :"user created",
        user,
        token
    })
})

authRouter.post('/login',async(req ,res)=>{
    const {email , password}= req.body;
    const user = await userModel.findOne({email , password});
    if(!user){
        return res.status(401).json({
            message: "Invalid email or password"
        });
    }
    res.status(200).json({
        message: "Login successful",
        user
    });
});

module.exports = authRouter;