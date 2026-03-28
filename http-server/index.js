import { fstat } from "node:fs";
import http from "node:http";
import fs from "node:fs/promises";
import react from "react";
//http by create own server 3030 port
/*
http.createServer((req,res) =>{
    switch(req.url){
        case "/":
            res.write("This is home page.")
            res.end();
            break;
        case "/contact":
            res.write("I am codPro Sui");
            res.end();
            break;
        default:
            res.statusCode = 404;
            res.end("Data no found 404")
    }
}).listen(3030,() =>{
    console.log("server start...")
});


//console info about server req and res
http.createServer((req,res) =>{
    console.log(req,res);
    res.end("open console and see big obj data")
}).listen(3030,() => console.log("server start....."))

//html code read
http.createServer((req,res) =>{
    (async () =>{
        try{
       let html = await fs.readFile("index.html","utf-8");
       res.statusCode = 200;
       res.setHeader("Content-Type","text/html");
       res.end(html)
    }catch{
        console.log("no render html")
    }
    })()
}).listen(3030,() =>{
    console.log("server starting....")
})


//js code excute from server
http
    .createServer((req, res) => {
        (async () => {
            try {
                let js = await fs.readFile("serverJs.js", "utf-8");
                res.statusCode = 200;
                res.setHeader("Content-Type", "text/html");
                res.end(`<html>
        <body>
        <script>${js}</script>
       </body>
       </html>`);
            } catch {
                console.log("error");
            }
        })();
    })
    .listen(4030, () => {
        console.log("running...");
    });

//alternative
http.createServer((req, res) => {
    (async () => {
        try {
            let js = await fs.readFile("jsRun.html", "utf-8");
            res.statusCode = 200;
            res.setHeader("Content-Type", "text/html");
            res.end(js)
        } catch {
            console.log("error")
        }
    })()
}).listen(3030, () => {
    console.log("running...")
})

//print json format in webpage from the server
http.createServer((req,res) =>{
    const user = {name: "CodPro Sui",role: "developer","age": 21};
    res.setHeader("Content-Type","application/json")
    res.statusCode = 200;
    res.end(JSON.stringify(user));
}).listen(2000)

//create api fetch it from local server get user details 
http.createServer((req, res) => {
    //allow to access and fetch api data
    res.setHeader("Access-Control-Allow-Origin","*");

    if (req.url === "/api/user" && req.method === "GET") {
        const user = { name: "CodPro Sui", role: "developer", "age": 21 };
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(user));
    } else {
        res.writeHead(404, { "Content-Type": "application/json" })
        res.end(JSON.stringify({ message: "No data found 4040" }))
    }
}).listen(3000, () => {
    console.log("server responsing....")

})
    */