const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const math = require('mathjs');
const app = express();

const db = new sqlite3.Database(':memory:');
db.run("CREATE TABLE users (id INTEGER, username TEXT)");
db.run("INSERT INTO users (id, username) VALUES (1, 'admin')");

app.get('/user', (req, res) => {
  const userId = req.query.id;
  const query = "SELECT * FROM users WHERE id = ?";
  db.all(query, [userId], (err, rows) => {
    if (err) {
      res.status(500).send("Database error");
    } else {
      res.json(rows);
    }
  });
});

// FIXED: Using a safe math library instead of eval()
app.get('/calculate', (req, res) => {
  const expression = req.query.math;
  try {
    const result = math.evaluate(expression);
    res.send(`Result: ${result}`);
  } catch (error) {
    res.status(400).send("Invalid expression");
  }
});

app.listen(3000, () => console.log('Secure app running on port 3000'));
