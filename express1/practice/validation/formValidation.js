import { body} from "express-validator";

export const formValidate = [
    body("name")
    .notEmpty()
    .withMessage("Cannot be empty!")
    .isLength({min: 3,max: 20})
    .withMessage("name should be between  3-20 chars ")
    .matches(/^[a-zA-Z\s]+$/)
    .withMessage("use alpha only")
    .trim()
    .customSanitizer(val =>{
      return val.toLowerCase()
     }),

    body("email")
    .notEmpty()
    .withMessage("enter email")
    .isEmail()
    .withMessage("enter valid email !")
    .normalizeEmail()
    .custom(val => {
      if(val === "example@gmail.com" || val ===  "admin@gmail.com"){
      throw new Error("take another email")
      }

     return true
     }),

    body("age")
    .notEmpty()
    .withMessage("cannot be empty !")
    .isInt({min: 10,max: 55})
    .withMessage("age between 10  to 55")
]
