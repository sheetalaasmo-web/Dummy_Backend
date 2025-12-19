const mongoose = require('mongoose');
const cardPriceEntrySchema = new mongoose.Schema({
    price: { type: Number, required: true },
    createdAt: { type: Date, default: Date.now },
});
const threeDigitCardSchema = new mongoose.Schema({
    label: { type: String, required: true },
    currentPrice: { type: Number, default: null },
    priceHistory: [cardPriceEntrySchema],
    isFavorite: { type: Boolean, default: false },
});
const module2SnapshotSchema = new mongoose.Schema({
    name: { type: String, required: true, default: () => `Snapshot ${ new Date().toLocaleString() }` },
cards: [threeDigitCardSchema],
    createdAt: { type: Date, default: Date.now },
});
const Module2DataSchema = new mongoose.Schema({
    singleton: { type: String, default: 'singleton', unique: true },
    cards: [threeDigitCardSchema],
    snapshots: [module2SnapshotSchema],
}, { timestamps: true });
const Module2Data = mongoose.model('Module2Data', Module2DataSchema);
module.exports = Module2Data;