const router = require('express').Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// REGISTER
router.post('/register', async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Check if user exists
        const emailExist = await User.findOne({ email });
        if (emailExist) return res.status(400).send('Email already exists');

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashPassword = await bcrypt.hash(password, salt);

        // Create user
        const user = new User({
            name,
            email,
            passwordHash: hashPassword
        });
        const savedUser = await user.save();
        res.send({ user: savedUser._id });
    } catch (err) {
        res.status(400).send(err);
    }
});

// LOGIN
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Check user
        const user = await User.findOne({ email });
        if (!user) return res.status(400).send('Email is not found');

        // Check password
        const validPass = await bcrypt.compare(password, user.passwordHash);
        if (!validPass) return res.status(400).send('Invalid password');

        // Create token
        const token = jwt.sign({ _id: user._id }, process.env.JWT_SECRET);
        res.header('Authorization', token).send({ token, user: { name: user.name, email: user.email, _id: user._id } });
    } catch (err) {
        res.status(400).send(err);
    }
});

// UPDATE USER (Budget Limit)
const auth = require('../middleware/authMiddleware');
router.patch('/update', auth, async (req, res) => {
    try {
        const { budgetLimit } = req.body;
        const user = await User.findByIdAndUpdate(
            req.user._id,
            { $set: { budgetLimit } },
            { new: true }
        ).select('-passwordHash'); // Exclude password from result

        res.json(user);
    } catch (err) {
        res.status(500).send(err);
    }
});

module.exports = router;
