const express = require("express");
const router = express.Router();
const usercontroller = require("../controller/usercontroller");

// ---------------- BLOG ----------------
router.get("/blogs", usercontroller.blog.getAll);
router.post("/blogs", usercontroller.blog.create);
router.put("/blogs/:id", usercontroller.blog.updateById);
router.delete("/blogs/:id", usercontroller.blog.deleteById);

// ---------------- CONTACT ----------------
router.get("/contacts", usercontroller.contact.getAll);
router.delete("/contacts/:id", usercontroller.contact.deleteById);

// ---------------- DESTINATION ----------------
router.get("/destinations", usercontroller.destination.getAll);
router.post("/destinations", usercontroller.destination.create);
router.put("/destinations/:id", usercontroller.destination.updateById);
router.delete("/destinations/:id", usercontroller.destination.deleteCascade);

// custom route: get packages by destination slug
router.get("/destinations/slug/:slug", usercontroller.destination.getPackagesBySlug);

// ---------------- PACKAGE CARD ----------------
router.get("/packagecards", usercontroller.packageCard.getAll);
router.get("/packagecards/:id", usercontroller.packageCard.getById);
router.post("/packagecards", usercontroller.packageCard.create);
router.put("/packagecards/:id", usercontroller.packageCard.updateById);
router.delete("/packagecards/:id", usercontroller.packageCard.deleteCascade);

// custom route: get package details by package slug
router.get("/packagecards/slug/:slug", usercontroller.packageCard.getDetailsBySlug);

// ---------------- PACKAGE DETAILS ----------------
// router.js (or routes file)
router.get("/packagedetails", usercontroller.packageDetails.getAll);
router.get("/packagedetails/:id", usercontroller.packageDetails.getById);
router.get("/packagedetails/package/:packageId", usercontroller.packageDetails.getByPackageId); // <-- new
router.post("/packagedetails", usercontroller.packageDetails.create);
router.put("/packagedetails/:id", usercontroller.packageDetails.updateById);
router.delete("/packagedetails/:id", usercontroller.packageDetails.deleteById);


// ---------------- REVIEW ----------------
router.get("/reviews", usercontroller.review.getAll);
router.post("/reviews", usercontroller.review.create);
router.put("/reviews/:id", usercontroller.review.updateById);
router.delete("/reviews/:id", usercontroller.review.deleteById);

// ---------------- SERVICE ----------------
router.get("/services", usercontroller.services.getAll);
router.post("/services", usercontroller.services.create);
router.put("/services/:id", usercontroller.services.updateById);
router.delete("/services/:id", usercontroller.services.deleteById);

// ---------------- SLIDER ----------------
router.get("/sliders", usercontroller.imageslides.getAll);
router.post("/sliders", usercontroller.imageslides.create);
router.put("/sliders/:id", usercontroller.imageslides.updateById);
router.delete("/sliders/:id", usercontroller.imageslides.deleteById);

// ---------------- TEAM ----------------
router.get("/teams", usercontroller.team.getAll);
router.post("/teams", usercontroller.team.create);
router.put("/teams/:id", usercontroller.team.updateById);
router.delete("/teams/:id", usercontroller.team.deleteById);

module.exports = router;
