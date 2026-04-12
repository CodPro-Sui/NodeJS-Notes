import express from "express";
import fs from "node:fs/promises"
import users from "./users.json" with { type: "json" };
const app = express();

/*
app.get("/",(req,res) =>{
    res.send("this is home route")
})

app.get("/careers",(req,res) =>{
    res.send({title:"Software Engineer",
        age:15,
        qualification: "BA"
    })
})

app.get("/products",(req,res) =>{
    res.send(`This product name ${req.query.p || "cs product"} and price Rs.${req.query.pr}`)
})

*/

//get and print in browser
//middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }))

app.get("/users", (req, res) => {
    const html = `
        <ol>
            ${users.map((e, i) => {
        return "<li>" + e.name + "</li>";
    }).join("")}
                            </ol>
                               `;
    res.send(html);
});
//post
app.post("/api/cs", async (req, res) => {
    try {
        let body = req.body;
        users.push({
            id: users.length + 1,
            ...body
        });
        await fs.writeFile("users.json", JSON.stringify(users));
        res.status(201).json({ mess: "success" })
    } catch {
        res.status(500).json({ mess: "something went wrong" })
    }
})
// patch for update for some info as already exist in db
app.patch("/api/users/:id", async (req, res) => {
    try {
        let body = req.body;
        let id = parseInt(req.params.id);
        let ind = users.findIndex(u => u.id === id);
        if (!ind) {
            return res.status(404).json({ err: "no found" })
        }
        users[ind] = Object.assign(users[ind],{...body});
        await fs.writeFile("users.json", JSON.stringify(users));
        res.status(200).json({ mess: `Done, updated ${id}` })
    } catch {
        return;
    }

})
//put methods
app.put("/api/users/:id", async (req, res) => {
    try {
        let body = req.body;
        let id = parseInt(req.params.id);
        let ind = users.findIndex(u => u.id === id);
        if(ind === -1) res.status(404).json({mess:"no found"})
        users[ind] = {id,...body};
        await fs.writeFile("users.json", JSON.stringify(users));
        res.status(200).json({ mess: "done" })
    } catch {
       res.status(404).json({mess:"no found"})
    }
})

//delete method
app.delete("/api/users/:id",async (req,res) =>{
    try{
        let id = parseInt(req.params.id);
        users.splice(id,1);
        await fs.writeFile("users.json",JSON.stringify(users));
        res.status(200).json({mess: "done"})
    }catch{
        res.status(404).json({mess:"no foumd to remove user"})
    }
    
})

app.listen(5050, () => {
    console.log("server start...");
});
