const express = require("express");
const fs = require("fs");

const router = express.Router();

// Query parameters example
router.get("/home", (req, res) => {
    const location = req.query.location;
    const name = req.query.name;
    const country = req.query.country;
    res.send(`This is route;<br/> Location: ${location}, Name: ${name}, Country: ${country}`);
});

// File reading with try-catch
router.get("/try-catch", (req, res) => {
    try {
        const data = fs.readFileSync(`${__dirname}/data.json`, "utf-8");
        const jsonData = JSON.parse(data);
        res.json(jsonData);
    } catch (error) {
        res.status(500).send("Error reading file");
    }
});

// Dynamic route
router.get("/user/:id", (req, res) => {
    const userId = req.params.id;
    res.send(`This is example of dynamic route; Hello User ${userId}`);
});

module.exports = router;
