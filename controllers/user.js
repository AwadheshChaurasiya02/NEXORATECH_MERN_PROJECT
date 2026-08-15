const User = require("../models/user");

module.exports.renderSignUpForm = (req,res) => {
    res.render("users/signup.ejs");
}

module.exports.userSignUp = async (req, res, next) => {
    try {
        let { username, email, password } = req.body;
        let user = new User({ username, email });
        let newUser = await User.register(user, password);
    
        req.login(newUser, (err) => {
            if (err) {
                return next(err); 
            }
            req.flash("success", "Welcome to NexoraTech");
            return res.redirect("/listings");
        });
    } catch (err) {
        req.flash("error", err.message);
        return res.redirect("/signup");
    }
}


module.exports.renderLoginForm = (req,res) => {
    res.render("users/login.ejs");
    }


module.exports.userLogin = (req,res) => {
    req.flash("success","Welcome to NexoraTech");
    let newRedirectUrl=res.locals.redirectUrl || "/listings";
    res.redirect(newRedirectUrl);
}


module.exports.userLogout = (req,res,next) => {
    req.logout((err) => {
        if(err){
            return next(err);
        }
        req.flash("success","You logged out successfully!");
        res.redirect("/listings");
    })
}