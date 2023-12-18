'use strict';

const express = require('express');
const morgan = require('morgan'); // logging middleware
const cors = require('cors');
const path = require('path');

const dao = require('./dao'); // module for accessing the DB
const userDao = require('./user-dao'); // module for accessing the user info in the DB



// init express
const app = new express();
const port = 3001;

// set-up the middlewares
app.use(morgan('dev'));
app.use(express.json());


const corsOptions = {
  origin: 'http://localhost:5173',
  credentials: true,
};

app.use(cors(corsOptions));

//app.use(cors());


/*** Set up Passport ***/
const passport = require('passport'); // auth middleware
const LocalStrategy = require('passport-local'); // username and password for login

// set up the "username and password" login strategy
// by setting a function to verify username and password
passport.use(new LocalStrategy(async function verify(username, password, callback) {
  const user = await userDao.getUser(username, password)
  if (!user)
    return callback(null, false, 'Incorrect username or password');

  return callback(null, user); // NOTE: user info in the session (all fields returned by userDao.getUser, i.e, id, username, name)
}));

// serialize and de-serialize the user (user object <-> session)
// we serialize the user id and we store it in the session: the session is very small in this way
passport.serializeUser(function (user, done) {
  done(null, user); //ho deciso che tengo l'id del db come id unico di passport, avrei potuto mettere anche l'email 
  //in user-dao mi serve la funzione per ottenere info sull'utente sulla base dell'id 
});

// starting from the data in the session, we extract the current (logged-in) user
passport.deserializeUser(function (id, done) {
  return done(null, id);
});








const session = require('express-session'); // enable sessions


// set up the session
app.use(session({
  // by default, Passport uses a MemoryStore to keep track of the sessions
  secret: 'vht4h739bwj93dkpkb',   //personalize this random string, should be a secret value -> cambia questo secret con valori a caso
  resave: false,
  saveUninitialized: false
}));

app.use(passport.authenticate('session'));
// custom middleware: check if a given request is coming from an authenticated user
const isLoggedIn = (req, res, next) => {
  if (req.isAuthenticated())
    return next();

  return res.status(401).json({ error: 'Not authenticated' });
}

/*** API ***/


/*** Users APIs ***/

// POST /api/sessions 
// login
app.post('/api/sessions', function (req, res, next) {
  passport.authenticate('local', (err, user, info) => {
    if (err)
      return next(err);
    if (!user) {
      // display wrong login messages
      return res.status(401).json(info);
    }
    // success, perform the login
    req.login(user, (err) => {
      if (err)
        return next(err);

      // req.user contains the authenticated user, we send all the user info back
      // this is coming from userDao.getUser()
      return res.json(req.user);
    });
  })(req, res, next);
});


// DELETE /sessions/current 
// logout
app.delete('/api/sessions/current', (req, res) => {
  req.logout(() => { res.end(); });
});

// GET /sessions/current
// check whether the user is logged in or not
app.get('/api/sessions/current', (req, res) => {
  if (req.isAuthenticated()) {
    res.status(200).json(req.user);
  }
  else
    res.status(401).json({ error: 'Unauthenticated user!' });;
});


// activate the server
app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});