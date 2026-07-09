const Inquiry = require("../models/Inquiry");

const createInquiry = async (req, res) => {
  try {
    const inquiry = new Inquiry(req.body);

    await inquiry.save();

    res.status(201).json({
      success: true,
      message: "Inquiry submitted successfully.",
      inquiry,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to submit inquiry.",
    });
  }
};

module.exports = {
  createInquiry,
};