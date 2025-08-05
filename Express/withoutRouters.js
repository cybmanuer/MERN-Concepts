// the programs defines that we can use diffrent paths , or can route user to diffrent paths or sub folders 

// we will include all the paths in a signle file 

// we are not using any router concept here 

// so if we use router we will save all pathses in diffrent folder(routes) and then import it.


const express = require('express');
const app = express();

app.use(express.json()); // Middleware to parse JSON

app.get('/',(req,res)=>{
    res.send("<center><h1 style='color:red;margin-top:20%';> WELCOME TO  HOMEPAGE</h1> <br> we have  USERS,PRODUCTS AND ORDERS paths in the same file ")
})
// --------------------- USERS ---------------------

// GET /users
app.get('/users', (req, res) => {
  res.send('Get all users, u can also pass some parameter (/users/PARAMETERS..) ');
});

// GET /users/:id
app.get('/users/:id', (req, res) => {
  res.send(`U PASSED THE PARAMETER : ${req.params.id}`);
});

// POST /users
app.post('/users', (req, res) => {
  res.send('Create new user');
});

// --------------------- PRODUCTS ---------------------

// GET /products
app.get('/products', (req, res) => {
  res.send('Get all products');
});

// GET /products/:id
app.get('/products/:id', (req, res) => {
  res.send(`Get product with ID: ${req.params.id}`);
});

// POST /products
app.post('/products', (req, res) => {
  res.send('Create new product');
});

// --------------------- ORDERS ---------------------

// GET /orders
app.get('/orders', (req, res) => {
  res.send('Get all orders');
});

// GET /orders/:id
app.get('/orders/:id', (req, res) => {
  res.send(`Get order with ID: ${req.params.id}`);
});

// DELETE /orders/:id
app.delete('/orders/:id', (req, res) => {
  res.send(`Order with ID ${req.params.id} deleted`);
});

// --------------------- SERVER START ---------------------

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
