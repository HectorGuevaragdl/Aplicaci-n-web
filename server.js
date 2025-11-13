const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const path = require("path");
const bodyParser = require("body-parser");

const app = express();
const db = new sqlite3.Database("./database.db");

app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public")));

db.run(`CREATE TABLE IF NOT EXISTS personas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT,
    edad INTEGER,
    correo TEXT
)`);

app.get("/api/personas", (req, res) => {
    db.all("SELECT * FROM personas", [], (err, rows) => {
        if (err) return res.status(500).send(err.message);
        res.json(rows);
    });
});

app.get("/api/personas/:id", (req, res) => {
    const id = req.params.id;
    db.get("SELECT * FROM personas WHERE id = ?", [id], (err, row) => {
        if (err) return res.status(500).send(err.message);
        res.json(row);
    });
});

app.post("/api/personas", (req, res) => {
    const { nombre, edad, correo } = req.body;
    db.run("INSERT INTO personas (nombre, edad, correo) VALUES (?, ?, ?)", [nombre, edad, correo], function (err) {
        if (err) return res.status(500).send(err.message);
        res.json({ id: this.lastID });
    });
});

app.put("/api/personas/:id", (req, res) => {
    const { nombre, edad, correo } = req.body;
    const id = req.params.id;
    db.run("UPDATE personas SET nombre = ?, edad = ?, correo = ? WHERE id = ?", [nombre, edad, correo, id], function (err) {
        if (err) return res.status(500).send(err.message);
        res.json({ updated: this.changes });
    });
});

app.delete("/api/personas/:id", (req, res) => {
    const id = req.params.id;
    db.run("DELETE FROM personas WHERE id = ?", [id], function (err) {
        if (err) return res.status(500).send(err.message);
        res.json({ deleted: this.changes });
    });
});

app.listen(3000, () => console.log("Servidor iniciado en http://localhost:3000"));
