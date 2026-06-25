const Member = require("../models/Member");

// Get All Members
exports.getMembers = async (req, res) => {
  try {
    const members = await Member.find();
    res.json(members);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Get Member By ID
exports.getMemberById = async (req, res) => {
  try {
    const member = await Member.findById(req.params.id);

    if (!member) {
      return res.status(404).json({
        message: "Member not found"
      });
    }

    res.json(member);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Add Member
exports.addMember = async (req, res) => {
  try {
    const { name, email, phone } = req.body;

    const member = await Member.create({
      name,
      email,
      phone
    });

    res.status(201).json(member);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Update Member
exports.updateMember = async (req, res) => {
  try {
    const member = await Member.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(member);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Delete Member
exports.deleteMember = async (req, res) => {
  try {
    await Member.findByIdAndDelete(req.params.id);

    res.json({
      message: "Member deleted"
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};