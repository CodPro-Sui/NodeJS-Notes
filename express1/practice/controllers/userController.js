import cs from "../models/userModel.js";
import {handleSubmit} from "../helper/userLogic.js";
import pagination from "../helper/pagination.js";

import { validationResult } from "express-validator";

export const getData = async (req,res) => {
    try{
        let {docs,counter,pages,page,hasPreviousPage,hasNextPage,previousPage,nextPage} = await pagination({source: cs,page:parseInt(req.query.page) || 1});
        
        res.render("print",{data:docs,pages,page,counter,hasPreviousPage,hasNextPage,previousPage,nextPage})
            
    }catch(err){
        res.status(500).json({success:false});
        console.log(err)
    }
}

export const putData = async (req,res) =>{
    try {
        /*await cs.create(req.body);
        res.status(301).redirect("/")*/
        let errs = validationResult(req);
        if(errs.isEmpty()){
           return res.send({success: "done",...req.body})
        }
        return res.status(400).render("err",{errs:errs.array()});
    } catch (error) {
        res.status(500).json({success: false});
        console.log(error)
    }
}

export const appendForm = async (req,res) =>{
    try {
        res.render("form",{handleSubmit});
    } catch (error) {
        res.status(500).json({success:false});
        console.log(error)
    }
}
