const express = require("express");
const { createOrganization, getAlLOrganization, deleteOrganization } = require("../Config/Firebase");

exports.createOrgController = async (req, res) => {
  try {
    const { name, email, status } = req.body;

    const newOrg = await createOrganization(name, email, status);
    

    res.status(201).json({
      status: true,
      message: "Organization created successfully",
      data: {
        organizationId: newOrg.id,
        name,
        email,
        status
      },
    });
  } catch (error) {
    console.log("error", error);
    res.status(500).json({ error: error.message });
  }
};


exports.getOrganizations = async (req, res) => {
  try {

    const organizationData = await getAlLOrganization(req.body);

    res.json(organizationData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deleteOrganization = async (req, res) => {
  try {
    await deleteOrganization(req.params.id);

    res.json({
      status: true,
      message: "Organization deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
