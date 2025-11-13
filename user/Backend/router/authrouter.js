const express = require('express');
const router = express.Router();
const auth = require('../controller/authcontroller');

router.post('/register', auth.register);
router.post('/login', auth.login);
router.get('/profile', auth.getProfile);
router.post('/logout', auth.logout);

module.exports = router;
