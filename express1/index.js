const express = require("express");

const app = express();

//middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.post("/", (req, res) => {
  res.send(req.body);
});

//params
app.post("/params/u/:id", (req, res) => {
  res.send(`now you are getting id ${req.params.id} user`);
});

app.post("/parans/:bookID/page/:id", (req, res) => {
  console.log(req.params);
});

//query
app.post("/query", (req, res) => {
  res.send(`you are searching name & age: ${req.query.name}-${req.query.age}`);
});

app.post("/info", (req, res) => {
  res.send({
    hostname: req.hostname,
    ip: req.ip,
    method: req.method,
    path: req.path,
  });
});

//properties
app.post("/information", (req, res) => {
  const obj = {
    hostname: req.hostname,
    ip: req.ip,
    ips: req.ips,
    method: req.method,
    originalUrl: req.originalUrl,
    path: req.path,
    protocol: req.protocol,
    secure: req.secure,
    route: req.route.path,
  };
  res.send(obj);
});

//methods
//acceps
app.post("/method1",(req,res) =>{
  if(req.accepts("html")){
    res.send("<h1>hello html<h1/>")
  }else if(req.accepts("json")){
    res.send({name:"cs",accept:"json"})
  }else{
    res.send("<message>hello xml<message/>")
  }
})

app.post("/method2",(req,res) =>{
  if(req.is("json")){
    console.log(req.headers.accept)
  }else if(req.is("html")){
    console.log(req.headers.accept)
  }else{
    console.log(req.headers.accept)
  }
  res.send("done")
})

app.post("/method3",(req,res) =>{
  console.log(req.get("User-Agent"));
  console.log(req.get("Host"));
  res.send("done")
})

app.post("/any",(req,res) =>{
  res.send(req.accepts["html","json","xml"])
})

app.listen(3000, () => {
  console.log("start server.....");
});
