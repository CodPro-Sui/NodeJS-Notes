import express from "express";
import session from "express-session";
import MongoStore from "connect-mongo";
import dotenv from "dotenv";

//config for .env file
dotenv.config();

//express initiat
const app = express();


//=============
//Middlwares
//==============

//express
app.use(express.json());

//==============
//session middlware
//==============

app.use(session({
    secret: "MyHashed**UserPassword**encrypted",
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
        mongoUrl: process.env.MONGO,
        collectionName: "csSession"
    }),
    cookie:{
        maxAge: 1000 * 60 
    }
}));

//==============
//routers
//==============

//Dashboard
app.get("/",(req,res) =>{
    if(!req.session.user){
        return res.status(401).send("<div><div>Please Login first!</div><a href='/login'>Login</a></div>")
    }
    res.send(`<p>Welcome : <strong>${req.session.user.name}</strong> 👋,</p>`)
});

//login
app.get("/login",(req,res) =>{
    const user = {
        _id: 1,
        name: "CodPro"
    };
    req.session.user = user;

    res.status(201).send('<p>You have successfully logged In. 🎉')
});

//logout
app.get("/logout",(req,res) =>{
    req.session.destroy((err) =>{
        if(!err){
            res.send("You logout!")
        }
    })
});

//about me
app.get("/about",(req,res) =>{
    if(req.session.user){
        res.send("<p>I am CodPro Sui 😎</p>")
    }else{
        res.status(401).send("<div><div>Please Login first!</div><a href='/login'>Login</a></div>")
    }
});

//=============
//start server
//=============

app.listen(3030,() =>{
    console.log("server running on this port 3030")
})
