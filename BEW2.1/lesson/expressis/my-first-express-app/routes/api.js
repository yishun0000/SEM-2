const express = require('express')

const router = express.Router()

router.get('/user', (req, res) => {
  res.send('User Page Route');
});
app.get('/users/:userId', (req, res) => {
  res.send(`User ID: ${req.params.userId}`);
});

module.exports = router