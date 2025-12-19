const User = require('../models/user.model');
const logger = require('./logger');

const seedSuperAdmin = async () => {
    try {
        const existingSuperAdmin = await User.findOne({ role: 'superadmin' });

        if (!existingSuperAdmin) {
            const superAdmin = new User({
                username: 'superadmin',
                email: 'superadmin@berrycasino.com',
                password: 'super123', // Password will be hashed by pre-save hook
                role: 'superadmin',
                isActive: true,
            });
            await superAdmin.save();
            logger.info('Superadmin account created successfully.');
        } else {
            logger.info('Superadmin account already exists.');
        }
    } catch (error) {
        logger.error('Error seeding superadmin:', error);
    }
};

module.exports = seedSuperAdmin;