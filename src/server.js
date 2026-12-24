const express = require('express');
const path = require('path');
require('dotenv').config();

// create express app
const app = express();
const port = process.env.PORT || 8081;

// check log env 
// console.log(process.env);

//config template engine ejs
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

//config static folder
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.send('Hello World! From server.js');
});

app.get('/sample',(req, res) => {
  res.render('sample.ejs')
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});