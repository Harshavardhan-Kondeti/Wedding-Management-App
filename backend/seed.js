const { sequelize, User, Vendor, Package } = require('./models');
const bcrypt = require('bcryptjs');

const seed = async () => {
  try {
    await sequelize.sync({ force: true }); // Reset DB

    // Create Vendors
    const vendorUser1 = await User.create({
      email: 'venue@example.com',
      password_hash: await bcrypt.hash('password', 10),
      full_name: 'Grand Plaza Owner',
      role: 'vendor',
    });

    const vendor1 = await Vendor.create({
      user_id: vendorUser1.id,
      business_name: 'The Grand Plaza',
      category: 'Venue',
      description: 'A luxurious venue for your dream wedding. Capacity: 500 guests.',
      location: 'New York, NY',
      contact_phone: '123-456-7890',
      verified: true,
    });

    await Package.create({
      vendor_id: vendor1.id,
      name: 'Gold Package',
      description: 'Full hall rental + Catering for 200 guests',
      price: 5000.00,
    });

    await Package.create({
      vendor_id: vendor1.id,
      name: 'Silver Package',
      description: 'Hall rental only',
      price: 3000.00,
    });

    const vendorUser2 = await User.create({
      email: 'photo@example.com',
      password_hash: await bcrypt.hash('password', 10),
      full_name: 'John Doe',
      role: 'vendor',
    });

    const vendor2 = await Vendor.create({
      user_id: vendorUser2.id,
      business_name: 'John Doe Photography',
      category: 'Photographer',
      description: 'Capturing your precious moments forever.',
      location: 'Brooklyn, NY',
      contact_phone: '987-654-3210',
      verified: true,
    });

    await Package.create({
      vendor_id: vendor2.id,
      name: 'Full Day Coverage',
      description: '10 hours coverage + 500 edited photos',
      price: 2000.00,
    });

    console.log('Database seeded successfully');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seed();
