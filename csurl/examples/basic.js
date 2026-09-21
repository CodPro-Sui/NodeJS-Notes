import express from "express";
import session from "express-session";
import csurl from "../src/index.js";

const app = express();

app.use(express.json());

app.use(session({
    secret: process.env.SESSION_SECRET || "development-secret",
    resave: false,
    saveUninitialized: false
}));

app.use(csurl());

app.get("/csrf-token", (req, res) => {
    res.json({
        csrfToken: req.session.csrfToken
    });
});

app.post("/profile", (req, res) => {
    res.json({
        success: true,
        message: "Profile updated"
    });
});

app.listen(3000, () => {
    console.log("CSurl example running on port 3000");
});
