const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.send('Ruta productos funcionando');
});

module.exports = router;