const express = require('express');
const router = express.Router();

// GET /products
router.get('/', (req, res) => {
  res.send('All products');
});

// GET /products/:id
router.get('/:id', (req, res) => {
  res.send(`Product ID: ${req.params.id}`);
});

// POST /products
router.post('/', (req, res) => {
  res.send('Product created');
});

// we can write above code in simple as below by using the method chaning ,
// we chain for the method with same path
// router.route('/')
// .get((req, res) => {
//   res.send('All products');
// })
// .post((req, res) => {
//   res.send('Product created');
// });


// router.route('/:id')
// .get((req, res) => {
//   res.send(`Product ID: ${req.params.id}`);
// });



module.exports = router;
