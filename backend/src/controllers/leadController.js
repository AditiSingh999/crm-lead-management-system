const Lead = require("../models/Lead");

exports.getLeads = async (req, res) => {
  const { status, priority, search } = req.query;
  const query = {};

  if (status) query.status = status;
  if (priority) query.priority = priority;

  if (search) {
    query.$or = [
      { name: { $regex: search, $options: "i" } },
      { email: { $regex: search, $options: "i" } },
      { company: { $regex: search, $options: "i" } }
    ];
  }

  if (req.user.role === "sales") {
    query.assignedTo = req.user._id;
  }

  const leads = await Lead.find(query)
    .populate("assignedTo", "name email role")
    .populate("createdBy", "name email role")
    .sort({ createdAt: -1 });

  res.json(leads);
};

exports.createLead = async (req, res) => {
  const lead = await Lead.create({
    ...req.body,
    createdBy: req.user._id
  });

  const populated = await lead.populate("assignedTo", "name email role");
  res.status(201).json(populated);
};

exports.updateLead = async (req, res) => {
  const lead = await Lead.findById(req.params.id);
  if (!lead) return res.status(404).json({ message: "Lead not found" });

  Object.assign(lead, req.body);
  await lead.save();

  const populated = await lead.populate("assignedTo", "name email role");
  res.json(populated);
};

exports.deleteLead = async (req, res) => {
  await Lead.findByIdAndDelete(req.params.id);
  res.json({ message: "Lead deleted successfully" });
};
