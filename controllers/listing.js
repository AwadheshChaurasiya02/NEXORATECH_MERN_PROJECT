const Listing = require("../models/listings");
const Wishlist = require("../models/wishlist");

module.exports.renderIndexPage = async (req, res) => {
    let allListings = await Listing.find({});

    let wishlist = null;

    if (req.user) {
        wishlist = await Wishlist.findOne({
            user: req.user._id
        });
    }

    res.render("listings/index.ejs", {
        allListings,
        wishlist
    });
}


module.exports.renderNewForm = (req,res) => {
    res.render("listings/new.ejs");
}

module.exports.renderShowPage = async(req,res) => {
    let {id} = req.params;

    let wishlist = null;

    if (req.user) {
        wishlist = await Wishlist.findOne({
            user: req.user._id
        });
    }

    let listing=await Listing.findById(id).populate({path:"reviews",populate:{path:"author"}}).populate("owner");

    if(!listing){
        req.flash("error","This product does not exist in NexoraTech");
        return res.redirect("/listings");
    }

    res.render("listings/show.ejs",{listing,wishlist});
}


module.exports.renderEditForm = async(req,res) => {
    let {id}=req.params;
    let listing=await Listing.findById(id);

    if(!listing){
        req.flash("error","This product does not exist in NexoraTech");
        return res.redirect("/listings");
    }

    let originalImageUrl=listing.image.url;
    let newImageUrl=originalImageUrl.replace("/upload","/upload/w_250");

    res.render("listings/edit.ejs",{listing,newImageUrl});
}


module.exports.updateListing = async(req,res) => {
    let {id} = req.params;
    let {listing}=req.body;
    let editListing = await Listing.findByIdAndUpdate(id,{...listing});

    if(typeof req.file !== "undefined"){
        let url=req.file.path;
        let filename=req.file.filename;
        editListing.image={url,filename};
        // await editListing.save();
    }

    await editListing.save();
    req.flash("success","Product Updated Successful!");
    res.redirect(`/listings/${id}`);
}


module.exports.createListing = async(req,res) => {
    let url= req.file.path;
    let filename=req.file.filename;
    let newListing = new Listing(req.body.listing);
    newListing.owner=req.user._id;
    newListing.image={url,filename};
    
    await newListing.save();
    req.flash("success","New Product Created Successful!");
    res.redirect("/listings");
}


module.exports.productPage = async (req,res) => {

    let wishlist = null;

    if (req.user) {
        wishlist = await Wishlist.findOne({
            user: req.user._id
        });
    }

    let allListings =await Listing.find({});
    res.render("listings/products.ejs",{allListings,wishlist});
}

module.exports.deleteListing = async(req,res) => {
    let {id}=req.params;
    await Listing.findByIdAndDelete(id);
    req.flash("success","Product Deleted Successful!");
    res.redirect(`/listings`);
}