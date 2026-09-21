import { home,login,registerForm,logout,loginForm,register,aboutme,projects,contact } from "../controllers/userController.js";
import express from "express";
import userFormValid from "../validator/userFormValid.js";
import isLogin from "../middlewares/auths.js";
//setupvrouter
const router = express.Router();

//routers
//gets routers
router.route("/").get(home);

//login
router.route("/login").get(login).post(userFormValid,loginForm)

//register once 
router.route("/register").get(register).post(userFormValid,registerForm);

//about me
router.route("/aboutme").get(isLogin,aboutme);

//projects
router.route("/projects").get(isLogin,projects);
router.route("/contact").get(isLogin,contact);
router.route("/logout").get(logout);
export default router;
