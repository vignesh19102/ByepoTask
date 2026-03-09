const express = require("express");
const router = express.Router();
const auth = require("../Middleware/jwtAuthMiddleware");
const {
  createUser,
  getUsers,
  deleteUser,
} = require("../Controller/user.controller");
const { userFormValidations } = require("../Middleware/ValidationCheck");

router.post(
  "/create",
  auth(["superAdmin", "admin"]),
  userFormValidations,
  createUser,
);
router.get("/", auth(["superAdmin", "admin"]), getUsers);
router.delete("/:id", auth(["superAdmin", "admin"]), deleteUser);

module.exports = router;
