const express = require("express");

const app = express();

app.get("/hello", (req, res) => {
    res.send("Hello, CI/CD!");
});

app.get("/add/:a/:b", (req, res) => {
    const a = Number(req.params.a);
    const b = Number(req.params.b);
    if (Number.isNaN(a) || Number.isNaN(b)) {
        return res.status(400).json({ error: "Parameters must be numbers" });
    }
    res.json({ result: a + b });
});

module.exports = app;