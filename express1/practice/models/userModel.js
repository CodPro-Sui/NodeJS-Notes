import mongoose from "mongoose";

const user = new mongoose.Schema({
    name:{
        type: String,
        required: true,
        minlength: 3,
        maxlength: 20
    },
    email:{
        type: String,
        match: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        required: true
    },
    age:{
        type: Number,
        min: 18,
        max:50
    }
});

export default mongoose.model("cs",user);