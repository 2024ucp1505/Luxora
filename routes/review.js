const express = require("express");
const router = express.Router({mergeParams: true});
const wrapAsync = require("../utils/wrapAsync.js");
const { validateReview  , isLoggesIn, isAuthor} = require("../middlewares.js");
const reviwController = require("../controllers/reviews.js");

//Review route
router.post("/" ,isLoggesIn, validateReview , wrapAsync(reviwController.createReview));

//Review Delete route
router.delete("/:reviewID" ,isLoggesIn,isAuthor, wrapAsync(reviwController.deleteReview));

module.exports = router;