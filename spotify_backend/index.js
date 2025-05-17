// npm init  : package.json  -- Tish is a node project;.
// npm i express : express.js package install hogaya --  project came to know we are using express

const express = require("express");
const mongoose  = require("mongoose");
const passport = require("passport");
require("dotenv").config();
const user = require("./models/User.js");
const JwtStrategy = require('passport-jwt').Strategy,
    ExtractJwt = require('passport-jwt').ExtractJwt;
const app = express();
const port = 8000;

// console.log(process.env);

// Connect mongoDB
//mongoose.connect takes 2 arguments : 1. which db to connect to (db,url), 2. Connection option 



mongoose.connect("mongodb+srv://yashd:" + process.env.MONGO_PASSWORD + "@spotifydb.b6mkhvt.mongodb.net/?retryWrites=true&w=majority&appName=SpotifyDB")
    .then(() => {
        console.log("Connected to Mongo! : DB = Spotify_DB");
    })
    .catch((err) => {
        console.error("Error While Connecting to Mongo:", err);
    });

//Setup passport JWT

let opts = {}
opts.jwtFromRequest = ExtractJwt.fromAuthHeaderAsBearerToken();
opts.secretOrKey = "yashkey";
passport.use(
    new JwtStrategy(opts, function(jwt_payload, done) {
    User.findOne({id: jwt_payload.sub}, function(err, user) {
        //done(error,doesTheUserExist)
        if (err) {
            return done(err, false);
        }
        if (user) {
            return done(null, user);
        } else {
            return done(null, false);
            // or you could create a new account
        }
    });
}));

// API : GET type : / :return text "Hello World"
app.get("/",(req, res)=>{
    // req contains all data for request 
    // res contains all data for response

    res.send("Hello World")
});

//Now we want to tell express that our server will be 8000
app.listen(port, () =>{
    console.log("App is running on port " + port);
})


