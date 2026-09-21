import test from "node:test";
import assert from "node:assert/strict";
import express from "express";
import session from "express-session";
import request from "supertest";

import csurl from "../src/index.js";

function createApp() {
    const app = express();

    app.use(express.json());

    app.use(session({
        secret: "test-secret",
        resave: false,
        saveUninitialized: false
    }));

    app.use(csurl());

    // Token endpoint
    app.get("/csrf-token", (req, res) => {
        res.json({
            csrfToken: req.csurl.token()
        });
    });

    // Protected routes
    app.post("/post", (req, res) => {
        res.json({ success: true });
    });

    app.put("/put", (req, res) => {
        res.json({ success: true });
    });

    app.patch("/patch", (req, res) => {
        res.json({ success: true });
    });

    app.delete("/delete", (req, res) => {
        res.json({ success: true });
    });

    // Safe route
    app.get("/public", (req, res) => {
        res.json({ success: true });
    });

    return app;
}


test("GET request is allowed", async () => {
    const app = createApp();

    const response = await request(app)
        .get("/public");

    assert.equal(response.status, 200);
});



test("CSRF token can be generated", async () => {
    const app = createApp();

    const response = await request(app)
        .get("/csrf-token");

    assert.equal(response.status, 200);
    assert.equal(typeof response.body.csrfToken, "string");
    assert.equal(response.body.csrfToken.length, 64);
});


test("POST without CSRF token is rejected", async () => {
    const app = createApp();

    const agent = request.agent(app);

    const response = await agent
        .post("/post");

    assert.equal(response.status, 403);
    assert.equal(
        response.body.error,
        "CSURL_INVALID_TOKEN"
    );
});


test("POST with valid CSRF token is allowed", async () => {
    const app = createApp();

    const agent = request.agent(app);

    const tokenResponse = await agent
        .get("/csrf-token");

    const token = tokenResponse.body.csrfToken;

    const response = await agent
        .post("/post")
        .set("X-CSRF-Token", token);

    assert.equal(response.status, 200);
    assert.equal(response.body.success, true);
});


test("Wrong CSRF token is rejected", async () => {
    const app = createApp();

    const agent = request.agent(app);

    await agent.get("/csrf-token");

    const response = await agent
        .post("/post")
        .set("X-CSRF-Token", "attacker-token");

    assert.equal(response.status, 403);
});


test("PUT requires CSRF token", async () => {
    const app = createApp();
    const agent = request.agent(app);

    const tokenResponse = await agent.get("/csrf-token");
    const token = tokenResponse.body.csrfToken;

    const response = await agent
        .put("/put")
        .set("X-CSRF-Token", token);

    assert.equal(response.status, 200);
});


test("PATCH requires CSRF token", async () => {
    const app = createApp();
    const agent = request.agent(app);

    const tokenResponse = await agent.get("/csrf-token");
    const token = tokenResponse.body.csrfToken;

    const response = await agent
        .patch("/patch")
        .set("X-CSRF-Token", token);

    assert.equal(response.status, 200);
});


test("DELETE requires CSRF token", async () => {
    const app = createApp();
    const agent = request.agent(app);

    const tokenResponse = await agent.get("/csrf-token");
    const token = tokenResponse.body.csrfToken;

    const response = await agent
        .delete("/delete")
        .set("X-CSRF-Token", token);

    assert.equal(response.status, 200);
});


test("Token from another session is rejected", async () => {
    const app = createApp();

    const user1 = request.agent(app);
    const user2 = request.agent(app);

    const tokenResponse = await user1
        .get("/csrf-token");

    const user1Token = tokenResponse.body.csrfToken;

    const response = await user2
        .post("/post")
        .set("X-CSRF-Token", user1Token);

    assert.equal(response.status, 403);
});



test("custom CSRF header works", async () => {
    const app = express();

    app.use(express.json());

    app.use(session({
        secret: "test-secret",
        resave: false,
        saveUninitialized: false
    }));

    app.use(csurl({
        header: "X-My-CSRF-Token"
    }));

    app.get("/token", (req, res) => {
        res.json({
            token: req.csurl.token()
        });
    });

    app.post("/protected", (req, res) => {
        res.json({ success: true });
    });

    const agent = request.agent(app);

    const tokenResponse = await agent
        .get("/token");

    const token = tokenResponse.body.token;

    const response = await agent
        .post("/protected")
        .set("X-My-CSRF-Token", token);

    assert.equal(response.status, 200);
});


test("custom session key works", async () => {
    const app = express();

    app.use(express.json());

    app.use(session({
        secret: "test-secret",
        resave: false,
        saveUninitialized: false
    }));

    app.use(csurl({
        sessionKey: "myToken"
    }));

    app.get("/token", (req, res) => {
        res.json({
            token: req.csurl.token()
        });
    });

    app.post("/protected", (req, res) => {
        res.json({ success: true });
    });

    const agent = request.agent(app);

    const tokenResponse = await agent
        .get("/token");

    const token = tokenResponse.body.token;

    const response = await agent
        .post("/protected")
        .set("X-CSRF-Token", token);

    assert.equal(response.status, 200);
});


