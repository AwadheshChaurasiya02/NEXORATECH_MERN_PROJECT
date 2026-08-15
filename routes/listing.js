const express=require("express");
const router=express.Router();
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");
const multer  = require('multer')
const {storage} = require("../cloudConfig.js");
const { renderNewForm, renderIndexPage, renderShowPage, renderEditForm, updateListing, createListing, productPage, deleteListing } = require("../controllers/listing.js");
const upload = multer({ storage });
const wrapAsync=require("../utils.js/wrapAsync.js");

router.get("/listings", wrapAsync(renderIndexPage));
router.get("/listings/new",isLoggedIn,renderNewForm);
router.get("/listings/:id",wrapAsync(renderShowPage));
router.get("/listings/:id/edit",isLoggedIn,isOwner,wrapAsync(renderEditForm));
router.put("/listings/:id",isLoggedIn,isOwner, upload.single("listing[image]"),validateListing,wrapAsync(updateListing));
router.post("/listings",isLoggedIn, upload.single("listing[image]"),validateListing,wrapAsync(createListing));
router.get("/products",wrapAsync(productPage));
router.delete("/listings/:id",isLoggedIn,isOwner,wrapAsync(deleteListing));

module.exports = router