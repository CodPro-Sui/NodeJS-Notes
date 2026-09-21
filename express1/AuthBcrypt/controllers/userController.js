import userModel from "../models/userModel.js";
import { validationResult } from "express-validator";
import bcrypt from "bcryptjs";
//controller (: users

export const home = async (req,res) =>{
    try {
        const isAccess = req.session.userId;
        res.render("home",{isAccess});
    } catch (error) {
        res.render("serverErr")
    }
};

export const login = async (req,res) =>{
    try {
        const isAccess = req.session.userId;
         //check already login
         if(req.session.userId){
          return res.redirect("/")
          }
        //footer
        const year = new Date().getFullYear();
        //check fill value
        const errs = validationResult(req);
        if(!errs.isEmpty()){
            return res.render("login",{errs: errs.mapped(),title:"login",year,isAccess});
        }
        res.render("login",{errs: {},title:"login",year,isAccess});
    } catch (error) {
        res.render("serverErr");
    }
};

export const loginForm = async (req,res) =>{
    try {
        const isAccess = req.session.userId;
        const year = new Date().getFullYear();
        //server err & save
        const {userId,password} = req.body;
        const user = await userModel.findOne({userId});
        if(!user){
            return res.render("login",{errs:{userId: "user id no found!"},title:"login",year,isAccess})
        }
        const isMatch = await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.render("login",{errs:{password: "invalid password!"},title:"login",year,isAccess})
        }
        req.session.userId = user.userId;
        return res.redirect("/");
    } catch (error) {
        console.log(error);
        res.render("serverErr")
    }
};

export const registerForm = async (req,res) =>{
    try {
       const isAccess = req.session.userId; 
        const year = new Date().getFullYear();
        const {userId,password} = req.body;

         console.log(userId,password);
        const user = await userModel.findOne({userId});
        if(user){
            return res.render("register",{errs: {userId: "already exists!"},title:"register",year,isAccess})
        }
        const hashPassword = await bcrypt.hash(password,10);
 console.log(hashPassword);
      await userModel.create({userId,password: hashPassword});
      return res.redirect("/login");
    } catch (error) {
    console.log(error);
        res.render("serverErr")
    }
};

export const register = async (req,res) =>{
    try {
         // check already login
         const isAccess = req.session.userId;
         if(isAccess){
          return res.redirect("/")
         }
        const year = new Date().getFullYear();
        const errs = validationResult(req);
        if(!errs.isEmpty()){
            return res.render("register",{errs: errs.mapped(),title:"register",year,isAccess})
        }
        res.render("register",{errs: {},title:"register",year,isAccess})
    } catch (error) {
 console.log(error);
        res.render("serverErr");
    }
};

export const aboutme = async (req,res) =>{
    try {
         const isAccess = req.session.userId;
        const year = new Date().getFullYear();
        res.render("aboutme",{title: "aboutme",year,isAccess})
    } catch (error) {
        res.render("serverErr");
    }
};

export const projects = async (req,res) =>{
    try{
      res.render("projects")
     }catch(error){
     res.render("serverErr");
     } 
}

export const contact = async (req,res) =>{
    try{
     res.render("contact");
    }catch(error){
    res.render("serverErr");
    }
}

export const logout = (req,res) =>{
      try{
       req.session.destroy((err) =>{
      if(!err) res.redirect("/");
       })
     }catch(error){
     res.render("serverErr");
    }
}
