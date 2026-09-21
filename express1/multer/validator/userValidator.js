import { body } from "express-validator";

const userSchema = [
    body("name")
    .notEmpty()
    .withMessage("name cannot be empty")
    .matches(/^[a-zA-Z\s]+$/)
    .withMessage("only alphabets allow!")
]

export default userSchema