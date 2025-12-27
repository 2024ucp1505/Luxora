const Listing = require("../models/listing");
const Review = require("../models/review");

module.exports.createReview = async (req , res) => {
    let {id} = req.params;
    const usedlisting = await Listing.findById(id);
    let newReview = new Review(req.body.review);
    usedlisting.reviews.push(newReview);
    newReview.author = req.user._id;
    await newReview.save();
    await usedlisting.save();
    req.flash("success" , "Successfully created a new review !");
    res.redirect(`/listings/${id}`);
}

module.exports.deleteReview = async (req , res) => {
    let {id , reviewID} = req.params;
    await Listing.findByIdAndUpdate(id , {$pull : {reviews: reviewID}});
    await Review.findByIdAndDelete(reviewID);
    req.flash("success" , "Successfully deleted the review !");
    res.redirect(`/listings/${id}`);
}