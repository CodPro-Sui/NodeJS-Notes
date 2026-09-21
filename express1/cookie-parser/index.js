import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";

const app = express();

dotenv.config();
app.use(express.json());
app.use(cookieParser(process.env.COOKIE_PASS));
app.get("/", (req, res) => {
    res.send(`home page : cookie found = ${req.signedCookies.myid || "no found"}`);
});

app.get("/set", (req, res) => {
    res.cookie("myid", "I am open",
        {
            maxAge: 1000 * 30,
            httpOnly: true,
            secure: process.env.ACCESS === "production",
            sameSite: "strict",
            signed: process.env.COOKIE_PASS !== ""
        })
res.send("cookie set successfully!");
});

app.get("/get", (req, res) => {
    res.send(`your cookie value : ${req.signedCookies.myid || ""}`)
});

app.get("/delete", (req, res) => {
    res.clearCookie("myid");
    res.send("successfully deleted!");
});

app.use((req, res) => {
    res.send("<h1>404 - page not found </h1>");
});

app.use((err, req, res, next) => {
    res.send("500 -  technical issue ");
});

app.listen(3030, () => {
    console.log("server running on this  port: 3030");
});
