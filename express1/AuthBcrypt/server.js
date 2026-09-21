import express from "express";
import dotenv from "dotenv";
import router from "./routers/userRouter.js"
import session from "express-session";
import MongoStore from "connect-mongo";

//import server & save data
import runServer from "./config/db.js";


//main body
dotenv.config();

//run database server

runServer();

//server
const app = express();

//engine
app.set('view engine','ejs');

//middlwares
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static('public'));

//session middlware
app.use(session({
    secret: "naushad&CodPro565@#fifth",
    resave:false,
    saveUninitialized: false,
    store: MongoStore.create({
        mongoUrl: process.env.MONGO,
        collectionName: "sessions"
    }),
    cookie:{
        maxAge: 1000 * 60 *  5
    }
}))

//inject router
app.use("/",router);

app.use((req,res) =>{
res.send("<div> 404 - page not found <a href='/'>home</a></div>");
});

app.use((err,res,req,next) =>{
res.send("Something went wrong! ");
});

//start server
const PORT = process.env.PORT || 3030;
app.listen(PORT,() =>{
    console.log(`server running on this port : ${PORT}`)
});
