const mongoose = require('mongoose');

const digitEntrySchema = new mongoose.Schema({
    value: { type: Number, required: true },
    createdAt: { type: Date, default: Date.now },
});

const digitSchema = new mongoose.Schema({
    label: { type: String, required: true },
    entries: [digitEntrySchema],
    total: { type: Number, default: 0 },
});

const module1SnapshotSchema = new mongoose.Schema({
    name: { type: String, required: true, default: () => `Snapshot ${new Date().toLocaleString()}` },
    digits: [digitSchema],
    grandTotal: { type: Number, required: true },
    createdAt: { type: Date, default: Date.now },
});

const Module1DataSchema = new mongoose.Schema({
    singleton: { type: String, default: 'singleton', unique: true },
    currentRun: [digitSchema],
    snapshots: [module1SnapshotSchema],
}, { timestamps: true });

const Module1Data = mongoose.model('Module1Data', Module1DataSchema);
module.exports = Module1Data;