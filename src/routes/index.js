const express = require('express');
const authRoutes = require('./auth.routes');
const userRoutes = require('./user.routes');
const { verifyJWT } = require('../middlewares/auth.middleware');
const createModuleController = require('../controllers/module.controller');
const Module1Data = require('../models/module1.model');
const Module2Data = require('../models/module2.model');
const Module3Data = require('../models/module3.model');
const { seedDigits, generateThreeDigitCards, seedFamilies } = require('../utils/initialData'); // We'll create this file

const router = express.Router();

// Public routes
router.use('/auth', authRoutes);

// Protected routes
router.use(verifyJWT);
router.use('/users', userRoutes);

// Module routes
const module1Controller = createModuleController(Module1Data, { currentRun: seedDigits, snapshots: [] });
const module2Controller = createModuleController(Module2Data, { cards: generateThreeDigitCards(), snapshots: [] });
const module3Controller = createModuleController(Module3Data, { families: seedFamilies, snapshots: [] });

router.get('/module1', module1Controller.getModuleData);
router.post('/module1', module1Controller.updateModuleData);

router.get('/module2', module2Controller.getModuleData);
router.post('/module2', module2Controller.updateModuleData);

router.get('/module3', module3Controller.getModuleData);
router.post('/module3', module3Controller.updateModuleData);


module.exports = router;