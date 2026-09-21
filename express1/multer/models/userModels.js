import mongoose from "mongoose";

let user = new mongoose.Schema({
    name:{
        type: String,
        required: true,
        milength: 4,
        maxlength: 15,
        match: /^[a-zA-Z\s]+$/
    }
})

export default mongoose.model("multer",user);