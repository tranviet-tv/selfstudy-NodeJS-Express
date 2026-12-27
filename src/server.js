require('dotenv').config();
const express = require('express');
const path = require('path');
const configViewEngine = require('./config/viewEngine');
const webRouter = require('./router/web');

// create express app
const app = express();
const port = process.env.PORT || 8888;

// check log env 
// console.log(process.env);

//config template engine ejs
configViewEngine(app);

//router
app.use('/', webRouter);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});