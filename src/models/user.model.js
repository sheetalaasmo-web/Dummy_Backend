const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true, trim: true },
    email: { type: String, required: true, unique: true, trim: true, lowercase: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['superadmin', 'admin', 'subadmin'], default: 'subadmin' },
    isActive: { type: Boolean, default: true },
}, { timestamps: true });

// Hash password before saving
// समाधान: async फ़ंक्शन से 'next' पैरामीटर और next() कॉल हटा दिए गए हैं
userSchema.pre('save', async function () {
    // केवल तभी चलें जब पासवर्ड संशोधित किया गया हो
    if (!this.isModified('password')) {
        return; // अगले पर जाने के लिए बस return करें
    }

    try {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
    } catch (error) {
        // एक वास्तविक त्रुटि को फेंकें जिसे Mongoose पकड़ सकता है
        throw new Error('Error hashing password');
    }
});

// Method to compare passwords
userSchema.methods.comparePassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model('User', userSchema);

module.exports = User;