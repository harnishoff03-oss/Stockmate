require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

async function createAdmin() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");

    const email = process.env.ADMIN_EMAIL;
    const password = process.env.ADMIN_PASSWORD;

    if (!email || !password) {
      throw new Error("Admin credentials missing in .env");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.findOneAndUpdate(
      { email: email.toLowerCase().trim() },
      {
        email: email.toLowerCase().trim(),
        password: hashedPassword,
        role: "admin"
      },
      { upsert: true, new: true, runValidators: true }
    );

    console.log("Admin account created successfully!");

    await mongoose.disconnect();

  } catch (error) {
    console.log("Error:", error.message);
    process.exitCode = 1;
    await mongoose.disconnect();
  }
}

createAdmin();