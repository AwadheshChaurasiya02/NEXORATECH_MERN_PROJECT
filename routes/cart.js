const express=require("express");
const { isLoggedIn } = require("../middleware");
const { createCart, cartPage, increaseItemQuantity, removeCart, decreaseItemQuantity } = require("../controllers/cart");
const router=express.Router();
const wrapAsync = require("../utils.js/wrapAsync");

router.post("/cart/new/:id",isLoggedIn,wrapAsync(createCart));
router.get("/cart",isLoggedIn,wrapAsync(cartPage));
router.post("/cart/increase/:id", isLoggedIn, wrapAsync(increaseItemQuantity));
router.post("/cart/decrease/:id", isLoggedIn, wrapAsync(decreaseItemQuantity ));
router.post("/cart/remove/:id", isLoggedIn, wrapAsync(removeCart));

module.exports = router