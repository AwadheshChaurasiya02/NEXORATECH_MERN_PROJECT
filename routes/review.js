const express=require("express");
const { isLoggedIn, validateReview, isReviewAuthor } = require("../middleware");
const { createReview, deleteReview } = require("../controllers/review");
const router=express.Router();
const wrapAsync = require("../utils.js/wrapAsync");

router.post("/listings/:id/reviews",isLoggedIn,validateReview,wrapAsync(createReview));
router.delete("/listings/:id/reviews/:reviewId",isLoggedIn,isReviewAuthor,wrapAsync(deleteReview));

module.exports = router