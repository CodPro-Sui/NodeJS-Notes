import fs from "node:fs";
import express from "express";
import { convertProcessSignalToExitCode } from "node:util";

const app = express();

//start middleware as you can understand like security guard between client and sever

//first middleware

let routes = ["/","/careers"];
app.use((req, res, next) => {
  if (!routes.includes(req.url)) {
    res.send("404 page not found ?");
  } else {
    console.log("condition 1 pass");
    console.log("first middleware successful pass");
    next();
  }
});

let login = true;

app.use((req,res,next) =>{
  if(login) {
    console.log("second pass");
    console.log("second middleware done");
    next()
  }else{
    res.send("sorry, we can not forward you.")
  }
})

app.get("/", (req, res) => {
  res.status(200).send("Home page");
});

app.get("/careers", (req, res) => {
  res.status(200).send("find software engineer jobs in india");
});

app.listen(5050, () => {
  console.log("starting...");
});
