require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });
const mongoose = require('mongoose');
const Product = require('../models/Product');

const SEED_PRODUCTS = [
  {
    name: '12V 12Ah Sprayer Battery',
    slug: '12v-12ah-sprayer',
    tagline: 'LiFePO4 · 2000+ Cycles',
    description: 'High-durability lithium-ion cells engineered for continuous discharge in agricultural sprayer pumps. Features advanced BMS protection.',
    category: 'sprayer',
    inStock: true,
    isWholesaleOnly: false,
    specs: {
      chemistry: 'LiFePO4',
      nominalVoltage: '12.8V',
      capacity: '12Ah',
      energy: '153.6Wh',
      cycleLife: '>2000 Cycles',
      weight: '1.5kg',
      dimensions: '151 x 98 x 101 mm',
    },
    bmsFeatures: [
      { title: 'Over-charge Protection', description: 'Prevents voltage spikes above safe limits.' },
      { title: 'Over-discharge Protection', description: 'Safeguards cell integrity at low capacity.' },
      { title: 'Short-circuit Protection', description: 'Instant disconnect on fault detection.' },
      { title: 'Thermal Protection', description: 'Active temperature monitoring and cutoff.' },
    ],
    applications: ['Agricultural Sprayers', 'Small Solar Storage', '12V DC Pumps'],
  },
  {
    name: '48V 20Ah e-Bike Pack',
    slug: '48v-20ah-ebike',
    tagline: 'LiFePO4 · 2000+ Cycles',
    description: 'High-capacity pack designed for extended range electric bicycles. Aluminum casing for superior thermal management.',
    category: 'ebike',
    inStock: true,
    isWholesaleOnly: false,
    specs: {
      chemistry: 'LiFePO4',
      nominalVoltage: '48V',
      capacity: '20Ah',
      energy: '960Wh',
      cycleLife: '>2000 Cycles',
      weight: '5.8kg',
      dimensions: '350 x 120 x 80 mm',
    },
    bmsFeatures: [
      { title: 'Over-charge Protection', description: 'Prevents voltage spikes above safe limits.' },
      { title: 'BMS Balancing', description: 'Active cell balancing for extended pack life.' },
      { title: 'Short-circuit Protection', description: 'Instant disconnect on fault detection.' },
      { title: 'Thermal Protection', description: 'Active temperature monitoring and cutoff.' },
    ],
    applications: ['Electric Bicycles', 'Light EVs', 'E-Scooters'],
  },
  {
    name: '24V 100Ah Deep Cycle',
    slug: '24v-100ah-deep-cycle',
    tagline: 'LiFePO4 · 3000+ Cycles',
    description: 'Heavy-duty energy storage for off-grid solar and inverter applications. Scalable architecture with integrated communication ports.',
    category: 'inverter',
    inStock: true,
    isWholesaleOnly: true,
    specs: {
      chemistry: 'LiFePO4',
      nominalVoltage: '24V',
      capacity: '100Ah',
      energy: '2400Wh',
      cycleLife: '>3000 Cycles',
      weight: '22kg',
      dimensions: '520 x 240 x 218 mm',
    },
    bmsFeatures: [
      { title: 'Over-charge Protection', description: 'Prevents voltage spikes above safe limits.' },
      { title: 'Over-discharge Protection', description: 'Safeguards cell integrity at low capacity.' },
      { title: 'CAN/RS485 Communication', description: 'Integrates with inverter BMS protocols.' },
      { title: 'Thermal Protection', description: 'Active temperature monitoring and cutoff.' },
    ],
    applications: ['Off-Grid Solar Systems', 'Home Inverters', 'Commercial UPS'],
  },
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    await Product.deleteMany({});
    console.log('🗑️  Cleared existing products');

    const inserted = await Product.insertMany(SEED_PRODUCTS);
    console.log(`✅ Seeded ${inserted.length} products`);
  } catch (err) {
    console.error('❌ Seed failed:', err.message);
  } finally {
    await mongoose.disconnect();
    console.log('👋 Disconnected');
    process.exit(0);
  }
};

seed();
