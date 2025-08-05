// below are the features and advatages of the express

// Features of Express:
// 1. Fast and lightweight - Express is minimal and unopinionated, making it a great choice for building APIs.
// 2. Middleware support - Express has a robust middleware system that allows you to add functionality to your application in a modular way. 
// Middleware functions can modify the request and response objects, and can also terminate the request-response cycle.


// express is the minimal,flexible and fast web framework for NODE
// express replaces the most of the Node modules like URL, HTTP and more. 
// express holds all of this modules with in it,
// it helps to reduce the code , like if we want to writ the below code we have to use url,http  and  other modules modules (ex in builtin_modules_practice.js)
 



const express = require('express');
const app = express();
const port = 8000;

app.set('view engine', 'ejs'); // used to set the view engine to ejs
// synatx : app.METHOD(path , (req,res) =>{ 'logic' })

app.get('/', (req, res) => {
    // res.send("<center><h1 style='color:orange';margin-top:20%;> WELCOME TO MANU HOMEPAGE</h1>")

    // res.send('Hello World!');
    // res.sendStatus(500) //used to send the STATUS CODE AS O/P 

    // res.status(404).send('Page not found'); // sends ERROR MSG  along with the STATUS CODE 

    // res.json({name : "manu", age: 20, city : "bengaluru"}); // sends the JSON data as O/P

    // res.redirect('https://manoharth.me'); // redirects to the given URL

    res.render('index', { title: 'My Home Page', text : `THIS IS EJS FILE` }); // renders the HTML file from the views folder , we have to install ejs npm package and rename idex.html -> index.ejs

    // app.use(express.static('public')); // used to serve static files like images, css, js files from the public folder

});

app.get('/about', (req, res) => {
    res.send(`Welcome MR.${req.query.name}`); // there no requried of URL  module to acess the name
});

app.get('/contact', (req, res) => {
    res.send('Contact Page');
});

app.get('/services', (req, res) => {
    res.send('Services Page');
});

app.get('/products', (req, res) => {
    res.send('Products Page');
});



//calling or initializing the module to run on particular port
app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`);
});