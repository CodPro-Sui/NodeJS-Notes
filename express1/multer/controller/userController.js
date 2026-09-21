
import { body, validationResult } from "express-validator";
import userModel from "../models/userModels.js";


export const home = async (req,res) =>{
    res.render("home")
}
export const upload = async (req,res,next) =>{
    try {
        const errs = validationResult(req);
        if(!errs.isEmpty()){
            res.send(errs.array())
        }
      if(!req.files || !req.files.avatar || !req.files.resume){
res.send("file not uploaded!.")
}
     res.status(200).send({...req.body,...req?.files});
    } catch (error) {
       next(error)
    }
}
