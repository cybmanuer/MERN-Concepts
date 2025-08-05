const express = require('express');
const router = express.Router();

// GET /orders
router.get('/', (req, res) => {
  res.send('All orders');
});

// GET /orders/:id
// the :id is used to get the dynamic id or what ever the input is given 
router.get('/:id', (req, res) => {
  res.send(`Order ID: ${req.params.id}`);
});

// DELETE /orders/:id
router.delete('/:id', (req, res) => {
  res.send(`Order ${req.params.id} deleted`);
});



// we can write above code in simple as below by using the method chaning , we chanin for the method with same path
// router.route('/:id') 
// .get((req, res) => {
//   res.send(`Order ID: ${req.params.id}`);
// })
// .delete((req, res) => {
//   res.send(`Order ${req.params.id} deleted`);
// });



module.exports = router;
