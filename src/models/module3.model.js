const mongoose = require('mongoose');

const familyMemberSchema = new mongoose.Schema({
    name: { type: String, required: true },
    balance: { type: Number, default: 0 },
});

const broadcastHistorySchema = new mongoose.Schema({
    amount: { type: Number, required: true },
    membersAffected: [String], 
    createdAt: { type: Date, default: Date.now },
});

const familySchema = new mongoose.Schema({
    name: { type: String, required: true },
    members: [familyMemberSchema],
    broadcastHistory: [broadcastHistorySchema],
    totalBalance: { type: Number, default: 0 },
    createdAt: { type: Date, default: Date.now },
});

const module3SnapshotSchema = new mongoose.Schema({
    name: { type: String, required: true, default: () => `Snapshot ${new Date().toLocaleString()}` },
    families: [familySchema],
    createdAt: { type: Date, default: Date.now },
});

const Module3DataSchema = new mongoose.Schema({
    singleton: { type: String, default: 'singleton', unique: true },
    families: [familySchema],
    snapshots: [module3SnapshotSchema],
}, { timestamps: true });

const Module3Data = mongoose.model('Module3Data', Module3DataSchema);
module.exports = Module3Data;