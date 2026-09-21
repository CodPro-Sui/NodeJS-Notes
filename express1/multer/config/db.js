import mongoose from "mongoose";

const runMongo = async () =>{
    try {
        await mongoose.connect(process.env.MONGO);
        console.log("successfully done!")
    } catch (error) {
        console.log(error)
    }
}

export default runMongo;