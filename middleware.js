const Cart = require("./models/cart");
const Listing = require("./models/listings");
const Review = require("./models/review");
const Wishlist = require("./models/wishlist");
const { listingSchema, reviewSchema } = require("./schema");
const ExpressError = require("./utils.js/ExpressError");

module.exports.validateListing = (req,res,next) => {
    let {error} = listingSchema.validate(req.body);
    if(error){
        let errMsg=error.details.map((el)=>el.message).join(",");
        throw new ExpressError(400,errMsg);
    }
    else{
        next();
    }
}


module.exports.validateReview = (req,res,next) => {
    let {error} = reviewSchema.validate(req.body);
    if(error){
        let errMsg = error.details.map((el=>el.message).join(","));
        throw new ExpressError(400,errMsg);
    }
    else{
        next();
    }
}


module.exports.isLoggedIn = (req,res,next) => {
    if(!req.isAuthenticated()){
        req.session.redirectUrl=req.originalUrl;
        req.flash("error","You must logged in first then access listings");
        return res.redirect("/login");
    }
    next();
}


module.exports.saveRedirectUrl = (req,res,next) => {
    if(req.session.redirectUrl){
        res.locals.redirectUrl=req.session.redirectUrl;
    }
    next();
}


module.exports.isOwner = async(req,res,next) => {
    let {id} = req.params;
    let listing = await Listing.findById(id);

    if (!listing) {
        req.flash("error","This product does not exist in NexoraTech");
        return res.redirect("/listings");
    }

    if(!listing.owner.equals(res.locals.currUser._id)){
        req.flash("error","You are not owner of this listing");
        return res.redirect(`/listings/${id}`);
    }
    next();
}

module.exports.isReviewAuthor = async (req, res, next) => {
    let { id, reviewId } = req.params;

    let newReview = await Review.findById(reviewId);

    if (!newReview) {
        req.flash("error", "Review not found");
        return res.redirect(`/listings/${id}`);
    }

    if (!newReview.author.equals(res.locals.currUser._id)) {
        req.flash("error", "You are not the author of this review");
        return res.redirect(`/listings/${id}`);
    }

    next();
};


module.exports.cartCount = async (req, res, next) => {

    if (req.user) {

        const cart = await Cart.findOne({
            user: req.user._id
        });

        res.locals.cartCount = cart
            ? cart.items.reduce((total, item) => total + item.quantity, 0)
            : 0;

    } else {

        res.locals.cartCount = 0;

    }

    next();
}


module.exports.wishlistCount = async (req, res, next) => {

    if (req.user) {

        const wishlist = await Wishlist.findOne({
            user: req.user._id
        });

        res.locals.wishlistCount = wishlist
            ? wishlist.products.length
            : 0;

    } else {

        res.locals.wishlistCount = 0;

    }

    next();
};


module.exports.isAdmin = (req,res,next) => {
    if(req.user && req.user.isAdmin){
        next();
    }
    else{
        req.flash("error","You are not Admin!");
        res.redirect("/listings");
    }
}