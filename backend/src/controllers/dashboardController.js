const Lead = require("../models/Lead");
const Task = require("../models/Task");
const User = require("../models/User");

exports.getDashboardStats = async (req, res) => {
  const leadQuery = {};
  const taskQuery = {};

  if (req.user.role === "sales") {
    leadQuery.assignedTo = req.user._id;
    taskQuery.assignedTo = req.user._id;
  }

  const [
    totalLeads,
    convertedLeads,
    lostLeads,
    totalTasks,
    completedTasks,
    totalUsers,
    revenueData,
    statusData
  ] = await Promise.all([
    Lead.countDocuments(leadQuery),
    Lead.countDocuments({ ...leadQuery, status: "Converted" }),
    Lead.countDocuments({ ...leadQuery, status: "Lost" }),
    Task.countDocuments(taskQuery),
    Task.countDocuments({ ...taskQuery, status: "Completed" }),
    User.countDocuments(),
    Lead.aggregate([
      { $match: { status: "Converted" } },
      { $group: { _id: null, totalRevenue: { $sum: "$dealValue" } } }
    ]),
    Lead.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } }
    ])
  ]);

  res.json({
    totalLeads,
    convertedLeads,
    lostLeads,
    totalTasks,
    completedTasks,
    totalUsers,
    totalRevenue: revenueData[0]?.totalRevenue || 0,
    statusData
  });
};
