const express = require("express");
const router = express.Router({ mergeParams: true });
const warpAsync = require("../utils/wrapAsync.js");
const { isLoggesIn, isOwner, validateListing } = require("../middlewares.js");
const listingsController = require("../controllers/listings.js");
const multer = require("multer");
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage: storage });

router.route("/")
  .get(warpAsync(listingsController.index))
  .post(
    isLoggesIn,
    upload.single("listing[image]"),
    validateListing,
    warpAsync(listingsController.create)
  );

//New route
router.get("/new", isLoggesIn, listingsController.newForm);

router.route("/:id")
  .get(warpAsync(listingsController.show))
  .put(
    isLoggesIn,
    isOwner,
    upload.single("listing[image]"),
    validateListing,
    warpAsync(listingsController.update)
  )
  .delete(
    isLoggesIn,
    isOwner,
    warpAsync(listingsController.deleteListing)
  );

//Edit Route
router.get(
  "/:id/edit",
  isLoggesIn,
  isOwner,
  warpAsync(listingsController.editForm)
);

module.exports = router;
