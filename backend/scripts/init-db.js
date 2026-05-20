require('dotenv').config();
const { sequelize, User, Request } = require('../models');

async function initializeDatabase() {
  try {
    console.log('Connecting to database...');
    await sequelize.authenticate();
    console.log('Database connection successful');

    console.log('Syncing database models...');
    await sequelize.sync({ force: true }); // Force sync for clean setup
    console.log('Database models synced');

    console.log('Creating demo users...');

    // Create admin user for Yaacoub El Mansour municipality
    const admin = await User.create({
      firstName: 'Ahmed',
      lastName: 'Bennani',
      email: 'admin@yaacoub.ma',
      password: 'Admin123!',
      role: 'admin',
      isActive: true
    });

    // Create employee user
    const employee = await User.create({
      firstName: 'Karim',
      lastName: 'Hassan',
      email: 'employee@yaacoub.ma',
      password: 'Employee123!',
      role: 'employee',
      department: 'Documents Division',
      position: 'Document Manager',
      phone: '+212 5 37 XX XX XX',
      isActive: true
    });

    // Create regular users (citizens)
    const user1 = await User.create({
      firstName: 'Fatima',
      lastName: 'Alaoui',
      email: 'fatima.alaoui@email.com',
      password: 'Password123!',
      role: 'citizen',
      isActive: true
    });

    const user2 = await User.create({
      firstName: 'Mohammed',
      lastName: 'Tazi',
      email: 'mohammed.tazi@email.com',
      password: 'Password123!',
      role: 'citizen',
      isActive: true
    });

    console.log('Creating demo requests...');

    // Create some sample requests
    await Request.create({
      userId: user1.id,
      documentType: 'Birth Certificate',
      requestNumber: 'REQ-001',
      municipality: 'Yaacoub El Mansour',
      description: 'Request for birth certificate copy',
      firstNameFr: 'Fatima',
      lastNameFr: 'Alaoui',
      firstNameAr: 'فاطمة',
      lastNameAr: 'العلوي',
      dateOfBirth: '1992-04-01',
      nationalId: 'A123456789',
      status: 'pending'
    });



    console.log('Demo data created successfully!');
    console.log('\nDemo Accounts:');
    console.log('Admin: admin@yaacoub.ma / Admin123!');
    console.log('Employee: employee@yaacoub.ma / Employee123!');
    console.log('Citizen 1: fatima.alaoui@email.com / Password123!');
    console.log('Citizen 2: mohammed.tazi@email.com / Password123!');

    process.exit(0);
  } catch (error) {
    console.error('Database initialization failed:', error);
    process.exit(1);
  }
}

initializeDatabase();