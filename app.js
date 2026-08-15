require("dotenv").config();

const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const express=require("express");
const app=express();
const path=require("path");
const ejsMate= require('ejs-mate');
const mongoose=require("mongoose");
const methodOverride = require('method-override');
const ExpressError = require("./utils.js/ExpressError.js");
const session = require('express-session');
const MongoStore = require('connect-mongo').default;
const flash = require('connect-flash');
const passport=require("passport");
const LocalStrategy=require("passport-local");

const listingRouter=require("./routes/listing.js");
const userRouter=require("./routes/user.js");
const cartRouter=require("./routes/cart.js");
const wishlistRouter=require("./routes/wishlist.js");
const orderRouter=require("./routes/order.js");
const filterRouter=require("./routes/filter.js");
const reviewRouter=require("./routes/review.js");
const User = require('./models/user.js');
const { cartCount, wishlistCount } = require('./middleware.js');

const dburl=process.env.ATLASDB_URL

const store=MongoStore.create({
    mongoUrl: dburl,
    crypto:{
        secret:process.env.SECRET,
    },
    touchAfter:24*3600
});


store.on("error",(err)=>{
    console.log("ERROR in mongo session store",err);
});

const sessionOption = {
    store,
    secret: process.env.SECRET,
    resave: false,
    saveUninitialized: true,
    cookie:{
        expires:Date.now()+7*24*60*60*1000,
        maxAge:7*24*60*60*1000,
        httpOnly:true,
    }
}

app.set("view engine","ejs");
app.engine('ejs', ejsMate);
app.set("views",path.join(__dirname,"/views"));
app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride('_method'));

app.use(session(sessionOption));
app.use(flash());
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// const mongoUrl='mongodb://127.0.0.1:27017/nexora';

async function main() {
    await mongoose.connect(dburl);

    console.log("MongoDB connected successfully");

    app.listen(8080, () => {
        console.log("listening on port 8080");
    });
}


main()
.then(() =>{
    console.log("sucessful connected to db");
})
.catch((err) => {
    console.log(err);
});

// locals variables

app.use((req,res,next) =>{
    res.locals.successMsg=req.flash("success");
    res.locals.errorMsg=req.flash("error");
    res.locals.currUser=req.user;
    next();
});


app.get("/",(req,res) => {
    res.redirect("/listings");
})


/////  cart count middleware  /////
app.use(cartCount);

/////  wishlist count middleware   ////
app.use(wishlistCount);

///   index page   /////
app.use("/",listingRouter);
app.use("/",userRouter);
app.use("/",cartRouter);
app.use("/",wishlistRouter);
app.use("/",orderRouter);
app.use("/",filterRouter);
app.use("/",reviewRouter);


////  page not found  ////

app.all("/*splat",(req,res,next)=>{
    next(new ExpressError(404,"page not found!"));
});

/////  error handling middleware  //////

app.use((err,req,res,next) => {
    let {statusCode=500,message="some error occuered"}=err;
    res.status(statusCode).render("error.ejs",{message});
});


