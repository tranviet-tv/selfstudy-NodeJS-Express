
const getHomePage = (req, res) => {
  res.send('Hello World! From server.js');
}

const getCheckABC = (req, res) => {
    res.send('Check ABC');
}

const getSamplePage = (req, res) => {
  res.render('sample.ejs');
}

module.exports = {getHomePage, getCheckABC, getSamplePage}