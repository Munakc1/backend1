const express = require("express");
const mysql = require("mysql2");
const college1Routes = require("./route/college1");
const studentRoutes = require("./route/student");

const app = express();

// MySQL Connection
const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Muna#12",
    database: "backend1",
    port: 3308 // Change to 3306 if you're using the default MySQL port
});

connection.connect((err) => {
    if (err) {
        console.error("❌ Error connecting to database:", err);
    } else {
        console.log("✅ Connected to the database successfully");
    }
});

// Pass connection to routes
app.set("db", connection);

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/college1", college1Routes);
app.use("/student", studentRoutes);

// Start server
app.listen(3000, () => {
    console.log("🚀 Server running at http://localhost:3000");
});
