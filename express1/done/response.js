const express = require("express");
const path = require("path");
const URL = require("url");
const app = express();
//response methods 

app.set("view engine","ejs");


//send()
app.get("/", (req, res) => {
    res.end("home page")
})

//json()
app.get("/json", (req, res) => {
    res.json({
        name: "CodPro Sui",
        age: 20
    })
})

app.get("/jsonp", (req, res) => {
    res.jsonp({
        name: "Naushad Ansari",
        hobby: "cs-scientist"
    })
})

//reciver
app.get("/recieve",(req,res) =>{
    res.end("you are successfully redirect!")
})

app.get("/redirect",(req,res) =>{
    res.sendStatus(302);
    res.redirect("/recieve");
})
app.get("/back",(req,res) =>{
    res.redirect("..")
})

//render


app.get("/render",(req,res) =>{
    res.render("index")
})

//download forcefully 
app.get("/downloadPdf",(req,res) =>{
    res.download("./views/Naushad.pdf","resume.pdf")
})

//sendFile to preview
app.get("/preview",(req,res) =>{
    res.sendFile(__dirname+"/views/Naushad.pdf")
});

//sendStatus code 

app.get("/status",(req,res) =>{
    res.sendStatus(200)
})

//headerSent
app.get("/send",(req,res) =>{
    console.log(res.headersSent);
    res.send("message");
    console.log(res.headersSent)
})

//res.get,set

app.get("/getting",(req,res) =>{
    res.set("Content-Tyoe","text/plain");
    res.set("X-cs","CodPro");
    console.log(res.get("X-cs"));
    res.end("end text")
})

app.listen(3030, () => {
    console.log("server started...")
}) 