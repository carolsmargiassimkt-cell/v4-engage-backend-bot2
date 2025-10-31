const express = require('express');
const router = express.Router();

router.post('/login', (req, res) => {
  const { email, password } = req.body;
  if (email && password) {
    // Login fictício, sem token
    return res.json({ message: 'Login OK' });
  }
  res.status(400).json({ error: 'Email e senha obrigatórios' });
});

module.exports = router;
