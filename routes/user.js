const express=require("express");
const { saveRedirectUrl } = require("../middleware");
const passport = require("passport");
const User = require("../models/user");
const { renderSignUpForm, userSignUp, renderLoginForm, userLogin, userLogout } = require("../controllers/user");
const router=express.Router();
const wrapAsync = require("../utils.js/wrapAsync");

router.get("/signup",renderSignUpForm);
router.post("/signup", wrapAsync(userSignUp));
router.get("/login",renderLoginForm);
router.post("/login",saveRedirectUrl,passport.authenticate("local",{failureRedirect:"/login",failureFlash:true}),userLogin);
router.get("/logout",userLogout);

module.exports = router