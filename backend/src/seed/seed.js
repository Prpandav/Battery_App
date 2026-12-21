"use strict";

require("dotenv").config({ path: require("path").join(__dirname, "../../.env") });
const mongoose = require("mongoose");
const Product = require("../models/Product");

const SEED_PRODUCTS = [
  {
    name: "12.8V 12Ah Agri Sprayer Pump Battery",
    slug: "12v-12ah-sprayer",
    tagline: "LiFePO₄ · 1,500–2,000 Deep Cycles",
    description:
      "Lightweight LiFePO₄ battery pack built for continuous discharge in agricultural sprayer pumps with Smart BMS safety protection.",
    category: "sprayer",
    inStock: true,
    isWholesaleOnly: false,
    specs: {
      chemistry: "LiFePO₄",
      nominalVoltage: "12.8V",
      capacity: "12Ah",
      energy: "153.6Wh",
      cycleLife: "1,500–2,000 Cycles",
      weight: "1.5 kg",
      dimensions: "151 x 98 x 101 mm",
    },
    bmsFeatures: [
      { title: "Over-charge Protection", description: "Prevents voltage spikes above safe limits." },
      { title: "Over-discharge Protection", description: "Safeguards cell integrity at low capacity." },
      { title: "Short-circuit Protection", description: "Instant disconnect on fault detection." },
      { title: "Thermal Protection", description: "Active temperature monitoring and cutoff." },
    ],
    applications: ["Agri Sprayer Pump", "Solar Battery"],
  },
  {
    name: "12.8V 5Ah Bike Self-Start Battery",
    slug: "12v-5ah-bike-self-start",
    tagline: "LiFePO₄ · Compact Self-Start Pack",
    description:
      "Compact, maintenance-free LiFePO₄ starting battery engineered for reliable motorcycle self-start cranking with Smart BMS protection.",
    category: "ebike",
    inStock: true,
    isWholesaleOnly: false,
    specs: {
      chemistry: "LiFePO₄",
      nominalVoltage: "12.8V",
      capacity: "5Ah",
      energy: "64Wh",
      cycleLife: "1,500–2,000 Cycles",
      weight: "0.75 kg",
      dimensions: "113 x 70 x 105 mm",
    },
    bmsFeatures: [
      { title: "High Cranking Support", description: "Designed for reliable 2W self-start ignition." },
      { title: "Over-charge Protection", description: "Prevents voltage spikes above safe limits." },
      { title: "Short-circuit Protection", description: "Instant disconnect on fault detection." },
      { title: "Thermal Protection", description: "Monitors temperature during hot Indian summers." },
    ],
    applications: ["Bike Self-Start"],
  },
  {
    name: "24V 100Ah Deep Cycle Pack",
    slug: "24v-100ah-deep-cycle",
    tagline: "LiFePO₄ · 1,500–2,000 Deep Cycles",
    description:
      "Heavy-duty LiFePO₄ energy storage for solar backup and home Inverter/UPS systems with sealed, fume-free safety.",
    category: "inverter",
    inStock: true,
    isWholesaleOnly: true,
    specs: {
      chemistry: "LiFePO₄",
      nominalVoltage: "25.6V",
      capacity: "100Ah",
      energy: "2560Wh",
      cycleLife: "1,500–2,000 Cycles",
      weight: "22 kg",
      dimensions: "520 x 240 x 218 mm",
    },
    bmsFeatures: [
      { title: "Over-charge Protection", description: "Prevents voltage spikes above safe limits." },
      { title: "Over-discharge Protection", description: "Safeguards cell integrity at low capacity." },
      { title: "Cell Balancing", description: "Keeps cells balanced for steady backup life." },
      { title: "Thermal Protection", description: "Active temperature monitoring and cutoff." },
    ],
    applications: ["Solar Battery", "Inverter/UPS"],
  },
];

const args = new Set(process.argv.slice(2));

const seed = async () => {
  if (process.env.NODE_ENV === "production" && !args.has("--force-prod")) {
    console.error(
      "Refusing to run destructive seed in production. Pass --force-prod AND --confirm-wipe only if intended.",
    );
    process.exit(1);
  }

  if (!args.has("--confirm-wipe")) {
    console.error(
      "Safety guard: seed.js deletes all existing products before inserting sample records. Re-run with --confirm-wipe to proceed.",
    );
    process.exit(1);
  }

  if (!process.env.MONGO_URI) {
    console.error("MONGO_URI is not set.");
    process.exit(1);
  }

  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");

    await Product.deleteMany({});
    console.log("Cleared existing products");

    const inserted = await Product.insertMany(SEED_PRODUCTS);
    console.log(`Seeded ${inserted.length} products`);
  } catch (err) {
    console.error("Seed failed:", err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
    console.log("Disconnected");
  }
};

seed();
