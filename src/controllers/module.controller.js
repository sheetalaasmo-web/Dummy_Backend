// backend/src/controllers/module.controller.js
const { asyncHandler, ApiResponse } = require('../utils/response');

const createModuleController = (Model, initialData) => {
    const getModuleData = asyncHandler(async (req, res) => {
        let data = await Model.findOne({ singleton: 'singleton' });
        if (!data) {
            data = await Model.create(initialData);
        }
        res.status(200).json(new ApiResponse(200, data));
    });

    const updateModuleData = asyncHandler(async (req, res) => {
        const updatedData = await Model.findOneAndUpdate(
            { singleton: 'singleton' },
            req.body,
            { new: true, upsert: true }
        );
        res.status(200).json(new ApiResponse(200, updatedData, 'Data saved successfully'));
    });

    return { getModuleData, updateModuleData };
};

module.exports = createModuleController;