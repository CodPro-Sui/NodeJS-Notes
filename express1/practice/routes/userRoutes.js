import express from "express";
import { getData,putData, appendForm} from "../controllers/userController.js";
import { formValidate } from "../validation/formValidation.js";
const router = express.Router();

router.get("/",getData);

router.route("/add").get(appendForm).post(formValidate,putData);

export default router