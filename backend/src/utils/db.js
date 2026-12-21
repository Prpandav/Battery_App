"use strict";

const mongoose = require("mongoose");
const { getEnv } = require("../config/env");

const connectDB = async () => {
  const { MONGO_URI } = getEnv();
  if (!MONGO_URI) throw new Error("MONGO_URI environment variable is not set");

  await mongoose.connect(MONGO_URI);
  console.log(`MongoDB connected: ${mongoose.connection.host}`);
};

module.exports = connectDB;
