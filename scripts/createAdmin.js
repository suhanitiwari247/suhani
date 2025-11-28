require("dotenv").config();
const mongoose = require("mongoose");
const User = require("../src/models/User");

async function start() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Mongo connected");

    const email = process.env.ADMIN_EMAIL;
    const pass = process.env.ADMIN_PASSWORD;

    const exists = await User.findOne({ email });
    if (exists) {
      console.log("Admin already exists:", email);
      return process.exit(0);
    }

    const admin = new User({
      name: "Super Admin",
      email,
      password: pass,
      role: "admin",
    });

    await admin.save();
    console.log("Admin Created:");
    console.log(" Email:", email);
    console.log(" Password:", pass);
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

start();
