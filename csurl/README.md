# protect-csrf 🛡️

**Simple CSRF protection middleware for Node.js and Express.**

## 📌 About

`protect-csrf` is a lightweight Express middleware that helps protect your application from **Cross-Site Request Forgery (CSRF)** attacks.

It uses a **session-bound CSRF token** to protect state-changing requests.

### Features

- 🔐 Secure CSRF token generation
- 🛡️ Protects `POST`, `PUT`, `PATCH`, and `DELETE`
- 🚫 Rejects missing or invalid tokens
- 🔒 Session-bound token verification
- ⚡ Lightweight and easy to use
- 🧪 Tested with Node.js test runner

---

## 📦 Installation

````bash
npm install protect-csrf


---

🚀 Usage

```JavaScript
import express from "express";
import session from "express-session";
import protectCSRF from "protect-csrf";

const app = express();

app.use(express.json());

app.use(session({
    secret: "your-secret",
    resave: false,
    saveUninitialized: false
}));

app.use(protectCSRF());

app.get("/csrf-token", (req, res) => {
    res.json({
        csrfToken: req.csurl.token()
    });
});

app.post("/profile", (req, res) => {
    res.json({
        message: "Protected request successful"
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
````

Send the token with protected requests:

```
fetch("/profile", {
    method: "POST",
    headers: {
        "Content-Type": "application/json",
        "X-CSRF-Token": token
    },
    body: JSON.stringify({
        name: "John"
    })
});
```

---

⚙️ Default Protection

By default, protect-csrf protects:

```
POST
PUT
PATCH
DELETE
```

Safe methods such as GET, HEAD, and OPTIONS are not checked.

---

Session Required
CSurl v1 uses express-session.
Make sure the session middleware is registered before protectCSRF():

```
app.use(session({
secret: process.env.SESSION_SECRET,
resave: false,
saveUninitialized: false
}));
```

```
 app.use(protectCSRF());
 ```
 If CSurl cannot find a session, it returns:
  500 Internal Server Error
  ```
   Response:
    {
     "error": "CSURL_SESSION_REQUIRED",
      "message": "CSurl requires express-session"
     }
     ```
---

Developer Info:

Naushad Ansari — CodPro-Sui

Built for developers who want simple and practical CSRF protection in Express applications.

🔗 Links

⭐ [GitHub Repository](https://github.com/CodPro-Sui/csurl)

---

📄 License

MIT License.

---

protect-csrf — Simple protection for Express. 🛡️
