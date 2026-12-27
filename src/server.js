require('dotenv').config();
const express = require('express');
const path = require('path');
const configViewEngine = require('./config/viewEngine');
const webRouter = require('./router/web');
const mysql = require('mysql2');

// create express app
const app = express();
const port = process.env.PORT || 8888;

// check log env 
// console.log(process.env);

//config template engine ejs
configViewEngine(app);

//router
app.use('/', webRouter);

//test connection to database 
const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
})

//simple query
connection.query(
  'select * from Users',
  function (err, results) {
    console.log('>>> check users table results:', results); // when done, show results
  })

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});