const express = require("express");
const router = express.Router();
const auth = require("../Middleware/jwtAuthMiddleware");
const {
  createFeature,
  updateFeature,
  deleteFeature,
  getFeatures,
  checkFeature,
} = require("../Controller/feature.controller");
const { featureFormValidations } = require("../Middleware/ValidationCheck");

// Org Admin Routes
router.get("/", auth(["admin", "user"]), getFeatures);
router.post(
  "/create",
  auth(["admin", "user"]),
  featureFormValidations,
  createFeature,
);
router.put(
  "/:id",
  auth(["admin", "user"]),
  featureFormValidations,
  updateFeature,
);
router.delete("/:id", auth(["admin", "user"]), deleteFeature);

// End User Route
router.post("/check", auth(["user"]), checkFeature);

module.exports = router;
