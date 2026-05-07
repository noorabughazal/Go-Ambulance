const passport = require('passport');
const FacebookStrategy = require('passport-facebook').Strategy;

passport.use(new FacebookStrategy({
  clientID: process.env.FACEBOOK_APP_ID || 'demo',
  clientSecret: process.env.FACEBOOK_APP_SECRET || 'demo',
  callbackURL: `${process.env.BASE_URL || 'http://localhost:5000'}/api/oauth/facebook/callback`,
  profileFields: ['id','emails','name']
},
(accessToken, refreshToken, profile, done) => done(null, profile)
));

passport.serializeUser((user, done) => done(null, user));
passport.deserializeUser((obj, done) => done(null, obj));
