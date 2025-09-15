const express = require("express");
const router = express.Router();

// Welcome route
router.get("/", (req, res) => {
    res.send("Welcome to the students route!");
});

// Fetch all students
router.get("/list", (req, res) => {
    const db = req.app.get("db");
    db.query("SELECT * FROM students1", (err, results) => {
        if (err) {
            console.error("Database error:", err);
            res.status(500).send("Database query error");
        } else {
            res.json(results);
        }
    });
});

// Get student details by ID
router.get("/details/:id", (req, res) => {
    const id = req.params.id;
    const db = req.app.get("db");

    db.query("SELECT * FROM students1 WHERE id = ?", [id], (err, results) => {
        if (err) {
            console.error("Database error:", err);
            res.status(500).send("Database query error");
        } else if (results.length === 0) {
            res.status(404).send("Student not found");
        } else {
            res.json(results[0]);
        }
    });
});

// Create a new student
router.post("/create", async (req, res) => {
    const { name, email, phone, address } = req.body;

    if (!name) {
        return res.status(400).send("Name is required");
    }

    const db = req.app.get("db");

    try {
        const [result] = await db.promise().query(
            "INSERT INTO students1 (name, email, phone, address) VALUES (?, ?, ?, ?)",
            [name, email || null, phone || null, address || null]
        );

        res.send({
            message: `${result.affectedRows} row(s) created with id ${result.insertId}`,
            data: req.body
        });
    } catch (err) {
        console.error("Database error:", err);
        res.status(500).send("Database insert error");
    }
});

router.put("/update", async (req, res) => {
    const id = req.params.id;
    const { name, email, phone, address } = req.body;

    if (!name) {
        return res.status(400).send("Name is required");
    }

    const db = req.app.get("db");

    try {
        const [result] = await db.promise().query(
            "INSERT INTO students1 (name, email, phone, address) VALUES (?, ?, ?, ?)",
            [name, email || null, phone || null, address || null]
        );

        res.send({
            message: `${result.affectedRows} row(s) created with id ${result.insertId}`,
            data: req.body
        });
    } catch (err) {
        console.error("Database error:", err);
        res.status(500).send("Database insert error");
    }
});
module.exports = router;
