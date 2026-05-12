require("dotenv").config();
const connectDB = require("./config/db");
const User = require("./models/User");
const Lead = require("./models/Lead");
const Task = require("./models/Task");

const seed = async () => {
  try {
    await connectDB();

    await User.deleteMany();
    await Lead.deleteMany();
    await Task.deleteMany();

    const admin = await User.create({
      name: "Aditi Admin",
      email: "admin@crm.com",
      password: "Admin@123",
      role: "admin"
    });

    const subAdmin = await User.create({
      name: "Sub Admin",
      email: "subadmin@crm.com",
      password: "Admin@123",
      role: "sub-admin"
    });

    const sales = await User.create({
      name: "Sales Executive",
      email: "sales@crm.com",
      password: "Admin@123",
      role: "sales"
    });

    await Lead.insertMany([
      {
        name: "Rahul Sharma",
        email: "rahul@example.com",
        phone: "9876543210",
        company: "TechNova",
        source: "LinkedIn",
        status: "New",
        priority: "High",
        dealValue: 50000,
        assignedTo: sales._id,
        createdBy: admin._id,
        notes: "Interested in CRM demo"
      },
      {
        name: "Priya Mehta",
        email: "priya@example.com",
        phone: "9123456789",
        company: "Growth Labs",
        source: "Website",
        status: "Converted",
        priority: "Medium",
        dealValue: 85000,
        assignedTo: sales._id,
        createdBy: subAdmin._id,
        notes: "Converted after follow-up"
      }
    ]);

    await Task.insertMany([
      {
        title: "Call Rahul for demo",
        description: "Schedule CRM product demo",
        priority: "High",
        status: "Pending",
        assignedTo: sales._id,
        createdBy: admin._id
      },
      {
        title: "Prepare monthly sales report",
        description: "Export lead data and prepare summary",
        priority: "Medium",
        status: "In Progress",
        assignedTo: subAdmin._id,
        createdBy: admin._id
      }
    ]);

    console.log("Data seeded successfully");
    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seed();
