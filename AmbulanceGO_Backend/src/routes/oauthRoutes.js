const express = require('express');
const passport = require('passport');
const router = express.Router();
require('../strategies/googleStrategy');
require('../strategies/facebookStrategy');

router.get('/google', passport.authenticate('google', { scope: ['profile','email'] }));
router.get('/google/callback',
  passport.authenticate('google', { failureRedirect: '/login.html' }),
  (req, res) => res.redirect('/dashboard.html?login=google_success')
);

router.get('/facebook', passport.authenticate('facebook', { scope: ['email'] }));
router.get('/facebook/callback',
  passport.authenticate('facebook', { failureRedirect: '/login.html' }),
  (req, res) => res.redirect('/dashboard.html?login=facebook_success')
);

module.exports = router;
