import { body } from "express-validator";

export default [
    body("userId")
    .notEmpty()
    .withMessage("userId cannot be empty!")
    .isLength({min: 5})
    .withMessage("atleast 5 chars!")
    .trim(),
   body ("password")
    .notEmpty()
    .withMessage("The password cannot be empty!")
    .isLength({min: 8})
    .withMessage("the password must 8 or more chars")
    .trim()
]
