


exports.userFormValidations = (req, res, next) => {
  const { name, email, role, password, organizationId } = req.body;
  if (!name) {
    return res.status(400).json({
      status: false,
      message: "Name is required",
    });
  }

  if (!email) {
    return res.status(400).json({
      status: false,
      message: "Email is required",
    });
  }

  if (!password) {
    return res.status(400).json({
      status: false,
      message: "Password is required",
    });
  }

  if (!role) {
    return res.status(400).json({
      status: false,
      message: "Role is required",
    });
  }

  if (!organizationId) {
    return res.status(400).json({
      status: false,
      message: "OrganizationId is required",
    });
  }

  next();
};

exports.organizationFormValidations = (req, res, next) => {
  const { name, email } = req.body;
  if (!name) {
    return res.status(400).json({
      status: false,
      message: "Name is required",
    });
  }

  if (!email) {
    return res.status(400).json({
      status: false,
      message: "Email is required",
    });
  }

  next();
};

exports.featureFormValidations = (req, res, next) => {
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({
      status: false,
      message: "title is required",
    });
  }

  next();
};