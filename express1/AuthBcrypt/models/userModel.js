import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    userId:{
        type: String,
        required: true,
        minlength: 5,
        unique: true
    },
    password:{
        type: String,
        required: true,
        minlength: 8
    }
});

export default mongoose.model("authentication",userSchema);