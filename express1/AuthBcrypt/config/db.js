import mongoose from "mongoose";

const runServer = async () =>{
    try {
        await mongoose.connect(process.env.MONGO);
        console.log("server established successfully!")
    } catch (error) {
        console.log(error);
        process.exit(1);
    }
};

export default runServer;