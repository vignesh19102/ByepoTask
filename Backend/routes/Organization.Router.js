const express = require("express");
const router = express.Router();
const auth = require("../Middleware/jwtAuthMiddleware");
const {
  createOrgController,
  getOrganizations,
  deleteOrganization,
} = require("../Controller/organization.controller");
const { organizationFormValidations } = require("../Middleware/ValidationCheck");

router.post(
  "/create",
  auth(["superAdmin"]),
  organizationFormValidations,
  createOrgController,
);
router.get("/", auth(["superAdmin", "admin"]), getOrganizations);
router.delete("/:id", auth(["superAdmin"]), deleteOrganization);

module.exports = router;
