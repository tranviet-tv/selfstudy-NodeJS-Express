require('dotenv').config();
const express = require('express');
const path = require('path');
const configViewEngine = require('./config/viewEngine');

// create express app
const app = express();
const port = process.env.PORT || 8888;

// check log env 
// console.log(process.env);

//config template engine ejs
configViewEngine(app);

app.get('/', (req, res) => {
  res.send('Hello World! From server.js');
});

app.get('/sample',(req, res) => {
  res.render('sample.ejs')
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});