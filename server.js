const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bodyParser = require('body-parser');

const app = express();

app.use(bodyParser.json());
app.use(express.static('public'));

const db = new sqlite3.Database('students.db');

db.serialize(() => {

    db.run(`
        CREATE TABLE IF NOT EXISTS students
        (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT,
            regno TEXT
        )
    `);

});

app.post('/addStudent', (req, res) => {

    const { name, regno } = req.body;

    const sql =
    `INSERT INTO students(name, regno)
     VALUES (?, ?)`;

    db.run(sql, [name, regno], function(err)
    {
        if(err)
        {
            return res.send("Error Adding Student");
        }

        res.send("Student Added Successfully");
    });

});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});