// he Router works as a "mini app," allowing  to define groups of related routes and middleware in separate files 
// and then mount them onto the main application.

// In Express, Routers are like mini-Express apps used to:
        // Organize routes into separate files
        // Group related routes together
        // Keep your code clean and modularized


// we have all other modules/paths defined in the routes folder
// then importing it into the main app file and mounting it.
// this make code simple 
// withoutRouters.js aas the same code without using the router concept , it is little bit dificult and large one 



const express = require('express');
const app = express();

// Import routers
const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');

app.use(express.json()); // This middleware is used to parse JSON request bodies

//home page 
app.get('/',(req,res)=>{
    res.send("<center><h1 style='color:red;margin-top:20%';> WELCOME TO  HOMEPAGE</h1> <br> we have  USERS,PRODUCTS AND ORDERS paths  and we used ROUTERS Concept HERE ")
})

// below code is used for mounting the routers onto the main application
// Mount routers, 'router' name will be included before the path like ('routername/....)
app.use('/users', userRoutes);
app.use('/products', productRoutes);
app.use('/orders', orderRoutes);


// Start server
app.listen(8000, () => {
  console.log('Server running on http://localhost:8000');
});
