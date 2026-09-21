import express from "express";
import cookieParser from "cookie-parser";
import csurf from "csurf";

const app = express();

app.use(express.json());
app.use(express.urlencoded({extended:false}));

const csrf = csurf({cookie: true});
app.use(cookieParser());

app.get("/",(req,res) =>{
res.send("<h1>home page</h1>");
});
let  TOKEN;
app.get("/submit",csrf,(req,res) =>{
TOKEN = req.csrfToken();
res.send(`
        <form method="POST" action="/submit">
            <input 
                type="hidden"
                name="_csrf"
                value="${TOKEN}"
            >

            <button>Submit</button>
        </form>
    `);
});

app.post("/submit",csrf,(req,res) =>{
console.log(req.body);
console.log("break!!!!");
const s1 = req.body._csrf === TOKEN ? "match": "unmatch";
console.log(s1)
res.send("success");
});

app.listen(3030,() =>{
console.log("running on 3030");
});
