import db from "./configs/db.js"
import dotenv from "dotenv";
import express from "express";
import route from "./routes/userRoutes.js"

dotenv.config();
db();
const app = express();

app.set("view engine","ejs");

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static("public"));


app.use("/",route);

app.use((err,req,res,next) =>{
    console.log(err);
    res.status(500).json({success: false,message: err.message || "Server Error"})
});

app.use((req,res) =>{
    res.status(404).json({success: false, message: "page not found"})
});

app.listen(3030,() => {
    console.log("server running on 3030 port")
})