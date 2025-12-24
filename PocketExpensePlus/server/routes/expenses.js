const router = require('express').Router();
const Expense = require('../models/Expense');
const auth = require('../middleware/authMiddleware');

// GET ALL EXPENSES (with optional filters)
router.get('/', auth, async (req, res) => {
    try {
        const { month, year, category } = req.query;
        let query = { user: req.user._id };

        if (month && year) {
            const startDate = new Date(year, month - 1, 1);
            const endDate = new Date(year, month, 0); // Last day of month
            query.date = { $gte: startDate, $lte: endDate };
        }

        if (category) {
            query.category = category;
        }

        const expenses = await Expense.find(query).sort({ date: -1 });
        res.json(expenses);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// ADD EXPENSE
router.post('/', auth, async (req, res) => {
    const expense = new Expense({
        user: req.user._id,
        amount: req.body.amount,
        category: req.body.category,
        paymentMethod: req.body.paymentMethod,
        date: req.body.date,
        notes: req.body.notes
    });

    try {
        const savedExpense = await expense.save();
        res.status(201).json(savedExpense);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// DELETE EXPENSE
router.delete('/:id', auth, async (req, res) => {
    try {
        const removedExpense = await Expense.deleteOne({ _id: req.params.id, user: req.user._id });
        if (removedExpense.deletedCount === 0) {
            return res.status(404).json({ message: "Expense not found or unauthorized" });
        }
        res.json(removedExpense);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// UPDATE EXPENSE
router.patch('/:id', auth, async (req, res) => {
    try {
        const updatedExpense = await Expense.findOneAndUpdate(
            { _id: req.params.id, user: req.user._id },
            { $set: req.body },
            { new: true }
        );
        if (!updatedExpense) return res.status(404).json({ message: "Expense not found or unauthorized" });
        res.json(updatedExpense);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// INSIGHTS: CATEGORY BREAKDOWN
router.get('/insights', auth, async (req, res) => {
    try {
        const { month, year } = req.query;
        if (!month || !year) return res.status(400).send("Month and Year required");

        const startDate = new Date(year, month - 1, 1);
        const endDate = new Date(year, month, 0);

        // Convert string ID to ObjectId is handled by mongoose usually, but let's be safe if needed, 
        // though in aggregation we often need strict types. Mongoose handles it if we use simple find, 
        // but for aggregate we might need mongoose.Types.ObjectId if we were using raw mongo driver.
        // Mongoose 'match' stage casts automatically in many cases, but let's use the model directly.

        const breakdown = await Expense.aggregate([
            {
                $match: {
                    user: new (require('mongoose').Types.ObjectId)(req.user._id),
                    date: { $gte: startDate, $lte: endDate }
                }
            },
            {
                $group: {
                    _id: "$category",
                    totalAmount: { $sum: "$amount" }
                }
            }
        ]);

        res.json(breakdown);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
