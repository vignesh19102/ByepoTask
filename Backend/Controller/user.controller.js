const { getAllUser, createUser, deleteUser } = require("../Config/Firebase");

const express = require("express");
const router = express.Router();

exports.createUser = async (req, res) => {
  try {
    const { name, email, password, role, organizationId, access, status } =
      req.body;

    const newUser = await createUser(
      name,
      email,
      password,
      role,
      organizationId,
      access,
      status,
      req.user,
    );

    if (!newUser) {
      return res.status(400).json({
        status: false,
        message: newUser?.message || "Failed to create user",
      });
    }

    if (!newUser?.status) {
      return res.status(400).json({
        status: false,
        message: newUser?.message || "Failed to create user",
      });
    }
    if (newUser) {
      res.status(201).json({
        status: true,
        message: newUser?.message || "User created successfully",
        data: newUser.data,
      });
    }
  } catch (error) {
    console.log("error", error);
    res.status(500).json({ error: error.message });
  }
};

exports.getUsers = async (req, res) => {
  try {
    const usersData = await getAllUser(req.user);

    res.json(usersData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    await deleteUser(req.params.id);

    res.json({
      status: true,
      message: "User deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
