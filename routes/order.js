const express=require("express");
const { isLoggedIn, isAdmin } = require("../middleware");
const { orderCheckout, orderCreate, orderDetails, admin, changeStatus, orderPage } = require("../controllers/order");
const router=express.Router();
const wrapAsync = require("../utils.js/wrapAsync");

router.get("/checkout", isLoggedIn, wrapAsync(orderCheckout));
router.post("/orders", isLoggedIn, wrapAsync(orderCreate));
router.get("/orders/:id", isLoggedIn,wrapAsync(orderDetails));
router.get("/orders", isLoggedIn,wrapAsync(orderPage));
router.get("/admin/orders", isLoggedIn,isAdmin, wrapAsync(admin));
router.post("/orders/:id/status", isLoggedIn, wrapAsync(changeStatus));

module.exports = router