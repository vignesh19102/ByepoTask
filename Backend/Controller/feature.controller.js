const {
  createFeature,
  updateFeature,
  deleteFeature,
  getAllFeature,
  checkFeature,
} = require("../Config/Firebase");

exports.getFeatures = async (req, res) => {
  try {
    if (!req.user.access.movies?.read && !req.user.access.song?.read) {
      return res.status(403).json({
        status: false,
        message: "Access denied to features",
      });
    }

    const featureData = await getAllFeature(req.user.access);
    if (!featureData?.status) {
      return res.status(400).json({
        status: false,
        message: featureData?.message || "Failed to fetch features",
      });
    }
    res.json(featureData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.createFeature = async (req, res) => {
  try {
    const result = await createFeature(req.body);
    if (result.status) {
      return res.status(201).json({
        status: true,
        message: "Feature created successfully",
        data: result.data,
      });
    }
    return res.status(400).json({ status: false, message: result.message });
  } catch (error) {
    console.error("Create Feature Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

exports.updateFeature = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await updateFeature(id, req.body);
    if (result.status) {
      return res.status(200).json({
        status: true,
        message: "Feature updated successfully",
      });
    }
    return res.status(400).json({ status: false, message: result.message });
  } catch (error) {
    console.error("Update Feature Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

exports.deleteFeature = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await deleteFeature(id);
    if (result.status) {
      return res.json({
        status: true,
        message: " deleted successfully",
      });
    }
    return res.status(400).json({ status: false, message: result.message });
  } catch (error) {
    console.error("Delete Feature Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

exports.checkFeature = async (req, res) => {
  try {
    const { type } = req.body;

    if (!type) {
      return res
        .status(400)
        .json({ status: false, message: "Type is required" });
    }

    if (!req.user.access.movies?.read && !req.user.access.song?.read) {
      return res.status(400).json({
        status: false,
        message: "Access denied to features",
      });
    }

    if (type === "movies" && !req.user.access.movies?.read) {
      return res.status(400).json({
        status: false,
        message: "Access denied to movies features",
      });
    }

    if (type === "song" && !req.user.access.song?.read) {
      return res.status(400).json({
        status: false,
        message: "Access denied to Song features",
      });
    }

    const result = await checkFeature(type, req.user?.access);

    if (result.status) {
      return res.json({ status: true, data: result.data });
    }
    return res.status(400).json({ status: false, message: result.message });
  } catch (error) {
    console.error("Check Feature Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
