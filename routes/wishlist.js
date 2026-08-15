const express=require("express");
const { isLoggedIn } = require("../middleware");
const { renderWishlistPage, addWishlist, removeWishlist } = require("../controllers/wishlist");
const router=express.Router();
const wrapAsync = require("../utils.js/wrapAsync");

router.get("/wishlist", isLoggedIn, wrapAsync(renderWishlistPage));
router.post("/wishlist/add/:id", isLoggedIn, wrapAsync(addWishlist));
router.post("/wishlist/remove/:id", isLoggedIn, wrapAsync(removeWishlist));

module.exports = router