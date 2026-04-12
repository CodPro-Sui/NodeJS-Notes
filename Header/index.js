
import express from "express";

const app = express();


app.get("/", (req, res) => {
  //set single header
  res.set("x-name", "codecs");
  //set multiple headers for response like this
  res.set({
    "X-power-By":"CS",
    "X-Team":"CS"
  })
  console.log(req.headers);
  console.log("response");
  //get from server request
  console.log(req.headers["x-coding"]);
  //use set and for response only
  console.log(req.headers)
  //getting header info
  console.log(res.get("X-power-By"));
  res.status(200).send("Home page");
});

app.get("/careers", (req, res) => {
  res.status(200).send("find software engineer jobs in india");
});

app.listen(5050, () => {
  console.log("starting...");
});


/*
========================
 1xx → Informational
========================
100 : Continue → Request received, continue sending
101 : Switching Protocols → Server switching protocol (e.g. HTTP → WebSocket)

========================
 2xx → Success
========================
200 : OK → Success (GET request)
201 : Created → Resource created (POST request)
202 : Accepted → Request accepted but not completed yet
204 : No Content → Success but no data to return

Example:
res.status(200).json({ message: "Data fetched successfully" });
res.status(201).json({ message: "User created" });

========================
 3xx → Redirection
========================
301 : Moved Permanently → URL permanently changed
302 : Found → Temporary redirect
304 : Not Modified → Cached data is still valid

Example:
res.redirect(301, "/new-route");

========================
 4xx → Client Errors
========================
400 : Bad Request → Invalid data sent by client
401 : Unauthorized → Login required
403 : Forbidden → Access denied
404 : Not Found → Resource not found
405 : Method Not Allowed → Wrong HTTP method
408 : Request Timeout → Client took too long
409 : Conflict → Data conflict (e.g. duplicate user)
422 : Unprocessable Entity → Validation error

Example:
res.status(400).json({ error: "Invalid input" });
res.status(401).json({ error: "Please login first" });
res.status(404).json({ error: "User not found" });

========================
 5xx → Server Errors
========================
500 : Internal Server Error → Server crashed / unknown error
501 : Not Implemented → Feature not available
502 : Bad Gateway → Invalid response from another server
503 : Service Unavailable → Server down / busy
504 : Gateway Timeout → Server took too long

Example:
res.status(500).json({ error: "Something went wrong" });
res.status(503).json({ error: "Server is busy" });

========================
 REAL EXPRESS EXAMPLE
========================
*/