const express = require("express");
const router = express.Router();

// Welcome route
router.get("/", (req, res) => {
    res.send("Welcome to the college route!");
});

// Fetch all colleges
router.get("/list", (req, res) => {
    const db = req.app.get("db");
    db.query("SELECT * FROM colleges1", (err, results) => {
        if (err) {
            console.error("Database error:", err);
            res.status(500).send("Database query error");
        } else {
            res.json(results);
        }
    });
});

// Get college details by ID
router.get("/details/:id", (req, res) => {
    const id = req.params.id;
    const db = req.app.get("db");

    db.query("SELECT * FROM colleges1 WHERE id = ?", [id], (err, results) => {
        if (err) {
            console.error("Database error:", err);
            res.status(500).send("Database query error");
        } else if (results.length === 0) {
            res.status(404).send("College not found");
        } else {
            res.json(results[0]);
        }
    });
});

// Search colleges by name
router.get("/search/:name", async (req, res) => {
    const name = req.params.name;
    const db = req.app.get("db");

    try {
        const [results] = await db.promise().query(
            "SELECT * FROM colleges1 WHERE name LIKE ?",
            [`%${name}%`]
        );
        res.json(results);
    } catch (err) {
        console.error("Database error:", err);
        res.status(500).send("Database query error");
    }
});

// Create a new college
router.post("/create", async (req, res) => {
    const collegesName = req.body.name;
    const collegesAddress = req.body.address;

    if (!collegesName && !collegesAddress) {
        return res.status(400).send("Name and address are required");
    }

    const db = req.app.get("db");

    try {
        const [result] = await db.promise().query(
            "INSERT INTO colleges1 (name, address) VALUES (?, ?)",
            [collegesName, collegesAddress]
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


router.put("/update/:id", async (req, res) => {
    const collegesId = req.params.id;
    const collegesName = req.body.name;
    const collegesAddress = req.body.address;

    if (!collegesName || !collegesAddress) {
        return res.status(400).send("Name and address are required");
    }

    const db = req.app.get("db");

    try {
        const [result] = await db.promise().query(
            "UPDATE colleges1 SET name = ?, address = ? WHERE id = ?",
            [collegesName, collegesAddress, collegesId]
        );

        if (result.affectedRows === 0) {
            return res.status(404).send("College not found");
        }

        res.send({
            message: `${result.affectedRows} row(s) updated.`,
            data: req.body
        });
    } catch (err) {
        console.error("Database error:", err);
        res.status(500).send("Database update error");
    }
});


router.patch("/update/:id", async (req, res) => {
    const collegesId = req.params.id;
    const collegesName = req.body.name;
    const collegesAddress = req.body.address;

    if (!collegesName || !collegesAddress) {
        return res.status(400).send("Name and address are required");
    }

    const db = req.app.get("db");

    try {
        const [result] = await db.promise().query(
            "UPDATE colleges1 SET name = ?, address = ? WHERE id = ?",
            [collegesName, collegesAddress, collegesId]
        );

        if (result.affectedRows === 0) {
            return res.status(404).send("College not found");
        }

        res.send({
            message: `${result.affectedRows} row(s) updated.`,
            data: req.body
        });
    } catch (err) {
        console.error("Database error:", err);
        res.status(500).send("Database update error");
    }
});


router.delete("/delete/:id", async (req, res) => {
    const collegesId = req.params.id;

    const db = req.app.get("db");

    try {
        const [result] = await db.promise().query(
            "DELETE FROM colleges1 WHERE id = ?",
            [collegesId]
        );

        if (result.affectedRows === 0) {
            return res.status(404).send("College not found");
        }

        res.send({
            message: `${result.affectedRows} row(s) deleted.`,
            deletedId: collegesId
        });
    } catch (err) {
        console.error("Database error:", err);
        res.status(500).send("Database delete error");
    }
});
router.patch("/update/:id", async (req, res) => {
    const collegesId = req.params.id;
    const { name, address } = req.body;

    // If no fields provided, reject
    if (!name && !address) {
        return res.status(400).send("At least one field (name or address) is required for update");
    }

    const db = req.app.get("db");

    try {
        // Build dynamic query
        let fields = [];
        let values = [];

        if (name) {
            fields.push("name = ?");
            values.push(name);
        }
        if (address) {
            fields.push("address = ?");
            values.push(address);
        }

        values.push(collegesId); // last value is ID

        const [result] = await db.promise().query(
            `UPDATE colleges1 SET ${fields.join(", ")} WHERE id = ?`,
            values
        );

        if (result.affectedRows === 0) {
            return res.status(404).send("College not found");
        }

        res.send({
            message: `${result.affectedRows} row(s) updated.`,
            data: req.body
        });
    } catch (err) {
        console.error("Database error:", err);
        res.status(500).send("Database update error");
    }
});



module.exports = router;
