import express from "express";
import { home,upload } from "../controller/userController.js";
import uploadFile from "../mlter/filesOperation.js";
import userSchema from "../validator/userValidator.js";
const router = express.Router();


router.route("/").get(home);
router.route("/upload")
.post(uploadFile.fields([{name: "avatar",maxCount: 1},{name: "resume",maxCount:1}]),userSchema,upload);

export default router
