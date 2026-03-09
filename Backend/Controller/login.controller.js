const jwt = require("jsonwebtoken");
const { checkUserLogin } = require("../Config/Firebase");
const { createUser } = require("../Config/Firebase");

exports.login = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    const userDetails = await checkUserLogin(email, password, role);

    if (!userDetails?.success) {
      return res.status(400).json({
        status: false,
        message: userDetails?.message || "Invalid email or password",
      });
    }

    const token = jwt.sign(
      {
        userId: userDetails.data.userId,
        name: userDetails.data.name,
        role: userDetails.data.role,
        access: userDetails.data.access,
        status: userDetails.data.status,
        organizationId: userDetails.data.organizationId,
      },
      process.env.JWT_SECRET,
    );

    console.log("userDetails", userDetails);

    res.status(200).json({
      message: userDetails?.message || "Login successful",
      token,
      userId: userDetails.data.id,
      name: userDetails.data.name,
      email: userDetails.data.email,
      role: userDetails.data.role,
      access: userDetails.data.access,
      status: userDetails.data.status,
      organizationId: userDetails.data.organizationId,
    });
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

exports.signup = async (req, res) => {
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
