import router from "./routers/userRouters.js";
import runMongo from "./config/db.js";
import dotenv from "dotenv";
import express from "express";
import multer from "multer";

dotenv.config();

runMongo();

const app = express();

app.set("view engine", "ejs");

app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(express.static("public"));


app.use("/",router);

app.use((req,res) =>{
    res.render("noFound")
})

app.use((err,req,res,next) =>{
    if(err instanceof multer.MulterError){
        switch(err.code){
            case "LIMIT_FILE_COUNT":
                res.send("too many files");
                break;
            case "LIMIT_FILE_SIZE":
                res.send("the file size too large");
                break;
            case "LIMIT_UNEXPECTED_FILE":
                res.send("unknown files");
                break;
            default:
                res.status(400).send("please upload correct file")
        }
    }else if(err){
   res.status(500).send(err.message);
}
next()
})
const PORT = process.env.PORT || 3030;

app.listen(PORT,() => {
    console.log(`server running on this this ${PORT}`)
})
