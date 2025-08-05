const express = require('express');
const router = express.Router();

// GET /users
router.get('/', (req, res) => {
  res.send('Get all users');
});
// the above code is responsible for handling user-related routes

// POST /users
router.post('/', (req, res) => {
  res.send('Create new user');
});

// GET /users/:id
router.get('/:id', (req, res) => {
  res.send(`User ID: ${req.params.id}`);
});
// the above code is responsible for handling the retrieval of a specific user by their ID

// we can write above code in simple as below
// router.route('/').get((req, res) => {
//   res.send('Get all users');
// }).post((req, res) => {
//   res.send('Create new user');
// });


// router.route('/:id').get((req, res) => {
//   res.send(`User ID: ${req.params.id}`);
// });



module.exports = router;