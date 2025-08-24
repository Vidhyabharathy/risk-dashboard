// backend/server.js
const express = require('express');
const cors = require('cors');
const snowflake = require('snowflake-sdk');

const app = express();
app.use(cors());

// Setup Snowflake connection
const connection = snowflake.createConnection({
  account: 'ZCEPOQV-LT72485',         // e.g., 'xy12345.ap-southeast-1'
  username: 'VIDHYABHARATHY',
  password: 'Chennai@99##$$',
  warehouse: 'YOUR_WAREHOUSE',
  database: 'YOUR_DATABASE',
  schema: 'YOUR_SCHEMA',
});

connection.connect((err) => {
  if (err) {
    console.error('Failed to connect to Snowflake:', err.message);
  } else {
    console.log('Connected to Snowflake successfully!');
  }
});

// API route to get data
app.get('/api/data', (req, res) => {
  connection.execute({
    sqlText: 'SELECT * FROM YOUR_TABLE LIMIT 10',
    complete: (err, stmt, rows) => {
      if (err) {
        console.error('Failed to execute query:', err.message);
        return res.status(500).send('Error executing query');
      }
      res.json(rows);
    },
  });
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
