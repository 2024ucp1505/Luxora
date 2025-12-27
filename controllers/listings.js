const Listing = require("../models/listing");
const axios = require("axios");

module.exports.index = async (req, res) => {
    const allListings = await Listing.find({});
    res.render("listings/index.ejs", { allListings });
 }

module.exports.newForm = (req, res) => {
    res.render("listings/new.ejs");
  }

module.exports.show = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id)
      .populate({ path: "reviews", populate: { path: "author" } })
      .populate("owner");
    if (!listing) {
      req.flash("error", "Cannot find that listing !");
      return res.redirect("/listings");
    }
    res.render("listings/show.ejs", { listing });
  }

module.exports.create = async (req, res, next) => {
    const {path , filename} = req.file;
    req.body.listing.image = {url : path , filename : filename};

    const {country , location} = req.body.listing;
    const query = `${location}, ${country}`;
    const apiKey = process.env.TOMTOM_API_KEY;
    const geocodeUrl = `https://api.tomtom.com/search/2/geocode/${encodeURIComponent(query)}.json?key=${apiKey}&limit=1`;
    const response = await axios.get(geocodeUrl);
    const geoData = response.data; 
    if (geoData.results && geoData.results.length > 0) 
      { const position = geoData.results[0].position; 
        const coordinates = [position.lon, position.lat];
        req.body.listing.geometry = { type: "Point", coordinates: coordinates };
      }

    const newListing = new Listing(req.body.listing);
    newListing.owner = req.user._id;
    
    await newListing.save();
    req.flash("success", "Successfully created a new listing !");
    res.redirect("/listings");
  }

module.exports.editForm = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    if (!listing) {
      req.flash("error", "Cannot find that listing !");
      return res.redirect("/listings");
    }
    originalImageUrl = listing.image.url;
    originalImageUrl = originalImageUrl.replace("/upload", "/upload/w_300");
    res.render("listings/edit.ejs", { listing , originalImageUrl });
  }

module.exports.update = async (req, res) => {
    let { id } = req.params;
    let updatedListing = await Listing.findByIdAndUpdate(id, { ...req.body.listing });

    if(typeof req.file !== "undefined"){
    const {path , filename} = req.file;
    updatedListing.image = {url : path , filename : filename};
    await updatedListing.save(); 
    }

    req.flash("success", "Successfully updated the listing !");
    res.redirect(`/listings/${id}`);
  }

module.exports.deleteListing = async (req, res) => {
    let { id } = req.params;
    await Listing.findByIdAndDelete(id);
    req.flash("success", "Successfully deleted the listing !");
    res.redirect("/listings");
  }