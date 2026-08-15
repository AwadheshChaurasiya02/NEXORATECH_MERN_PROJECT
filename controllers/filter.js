const Listing = require("../models/listings");
const Wishlist = require("../models/wishlist");

module.exports.searchRoute = async(req,res) => {
    let {q} = req.query;

    let wishlist = null;

    if (req.user) {
        wishlist = await Wishlist.findOne({
            user: req.user._id
        });
    }

    if(!q){
        req.flash("error","Please provide a valid product category");
        return res.redirect(req.get("Referer") || "/listings");
    }
    let allListings = await Listing.find({category:new RegExp(q, "i")});

     if(allListings.length===0){
        req.flash("error","This Product is not available on NexoraTech");
        return res.redirect(req.get("Referer") || "/listings");
    }

    res.render("listings/search.ejs",{allListings,wishlist});
}

module.exports.mobiles = async(req,res) => {

    let wishlist = null;

    if (req.user) {
        wishlist = await Wishlist.findOne({
            user: req.user._id
        });
    }

    let allListings = await Listing.find({category:"Mobile"});

    if(allListings.length===0){
        req.flash("error","This Product is not available on NexoraTech");
        return res.redirect(req.get("Referer") || "/listings");
    }

    res.render("listings/filter.ejs",{allListings,wishlist});
}


module.exports.laptops = async(req,res) => {

    let wishlist = null;

    if (req.user) {
        wishlist = await Wishlist.findOne({
            user: req.user._id
        });
    }

    let allListings = await Listing.find({category:"Laptop"});

    if(allListings.length===0){
        req.flash("error","This Product is not available on NexoraTech");
        return res.redirect(req.get("Referer") || "/listings");
    }

    res.render("listings/filter.ejs",{allListings,wishlist});
}


module.exports.tvs = async(req,res) => {

    let wishlist = null;

    if (req.user) {
        wishlist = await Wishlist.findOne({
            user: req.user._id
        });
    }

    let allListings = await Listing.find({category:"TV"});

    if(allListings.length===0){
        req.flash("error","This Product is not available on NexoraTech");
        return res.redirect(req.get("Referer") || "/listings");
    }

    res.render("listings/filter.ejs",{allListings,wishlist});
}


module.exports.speakers = async(req,res) => {

    let wishlist = null;

    if (req.user) {
        wishlist = await Wishlist.findOne({
            user: req.user._id
        });
    }

    let allListings = await Listing.find({category:"Speaker"});

    if(allListings.length===0){
        req.flash("error","This Product is not available on NexoraTech");
        return res.redirect(req.get("Referer") || "/listings");
    }

    res.render("listings/filter.ejs",{allListings,wishlist});
}


module.exports.headphones = async(req,res) => {

    let wishlist = null;

    if (req.user) {
        wishlist = await Wishlist.findOne({
            user: req.user._id
        });
    }

    let allListings = await Listing.find({category:"Headphone"});

    if(allListings.length===0){
        req.flash("error","This Product is not available on NexoraTech");
        return res.redirect(req.get("Referer") || "/listings");
    }

    res.render("listings/filter.ejs",{allListings,wishlist});
}


module.exports.watches = async(req,res) => {

    let wishlist = null;

    if (req.user) {
        wishlist = await Wishlist.findOne({
            user: req.user._id
        });
    }

    let allListings = await Listing.find({category:"Watch"});

    if(allListings.length===0){
        req.flash("error","This Product is not available on NexoraTech");
        return res.redirect(req.get("Referer") || "/listings");
    }

    res.render("listings/filter.ejs",{allListings,wishlist});
}