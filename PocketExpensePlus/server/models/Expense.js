const mongoose = require('mongoose');

const ExpenseSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    amount: {
        type: Number,
        required: true
    },
    category: {
        type: String,
        required: true, // e.g., 'Food', 'Transport', 'Entertainment'
    },
    paymentMethod: {
        type: String,
        required: true, // e.g., 'Cash', 'Credit Card', 'UPI'
    },
    date: {
        type: Date,
        default: Date.now,
        required: true
    },
    notes: {
        type: String
    }
}, { timestamps: true });

module.exports = mongoose.model('Expense', ExpenseSchema);
