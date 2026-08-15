const express=require("express");
const { searchRoute, mobiles, laptops, tvs, speakers, watches, headphones } = require("../controllers/filter");
const router=express.Router();
const wrapAsync=require("../utils.js/wrapAsync");

router.get("/search",wrapAsync(searchRoute));
router.get("/mobiles",wrapAsync(mobiles));
router.get("/laptops",wrapAsync(laptops));
router.get("/tvs",wrapAsync(tvs));
router.get("/speakers",wrapAsync(speakers));
router.get("/headphones",wrapAsync(headphones));
router.get("/watches",wrapAsync(watches));

module.exports = router