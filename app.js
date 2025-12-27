if(process.env.NODE_ENV !== "production"){
    require("dotenv").config();
}
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const ExpressError = require("./utils/ExpressError.js");
const session = require("express-session");
var MongoDBStore = require('connect-mongodb-session')(session);
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");
const listingRoutes = require("./routes/listing.js");
const reviewRoutes = require("./routes/review.js");
const userRoutes = require("./routes/user.js");
//-------------------------------------------

const dbUrl = process.env.ATLASDB_URL;

//------------------------------------------
app.set("view engine" , "ejs");
app.set("views" , path.join(__dirname , "views"));
app.use(express.urlencoded({extended: true}));
app.use(methodOverride("_method"));
app.engine("ejs" , ejsMate);
app.use(express.static(path.join(__dirname , "/public")));
//-------------------------------------------

//Session configuration
//------------------------------------------
var store = new MongoDBStore({
    uri: dbUrl,
    collection: 'sessions',
    touchAfter: 24 * 3600 ,
});

store.on("error" , function(e){
    console.log("Session store error!" , e);
});

const sessionConfig = {
    store : store,
    secret : process.env.SECRET,
    resave : false,
    saveUninitialized : true,
    cookie : {
        httpOnly : true,
        expires : Date.now() + 1000 * 60 * 60 * 24 *7,
        maxAge : 1000 * 60 * 60 * 24 *7
    }
};

app.use(session(sessionConfig));
app.use(flash());
//-------------------------------------------

//Passport configuration
//------------------------------------------
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());
//-------------------------------------------

//Basic database and server setup
//------------------------------------------
app.listen(8080 , () => {
    console.log("Listening at 8080");
});

main()
    .then(res => console.log("Data base connected !"))
    .catch(err => console.log(err));
async function  main() {
    await mongoose.connect(process.env.ATLASDB_URL , {
        ssl: true, 
    });
}
//-------------------------------------------

app.use((req , res , next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;
    next();
});

//Using listing routes
app.use("/listings", listingRoutes);

//Using review routes
app.use("/listings/:id/reviews", reviewRoutes);

//Using user routes
app.use("/", userRoutes);


//Catch all route for invalid paths
app.use((req , res , next) => {
    next(new ExpressError(404 , "Page Not Found!"));
});

//Error handling middleware
app.use((err , req , res , next) => {
    let {status=500 , message="Something went wrong"} =err;
    res.status(status).render("error.ejs" , {message});
    // res.status(status).send(message);
}); 