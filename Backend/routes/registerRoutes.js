const express = require('express');
const router = express.Router();

const User = require("../models/Register");

// CREATE 
router.post("/signup", async (req, res) => {
    const user = new User(req.body);
    const result = await user.save();
    res.json({
        message: "Signup successfull",
        data: result,
    })
})

// READ
router.get('/signup', async (req, res) => {
    const user = await User.find();
    res.json(user);
});


// login API
router.post('/login', async (req, res) => {

    const { email, password } = req.body;

    const user = await User.findOne({ email: email });

    if (!user) {
        return res.json({ message: "User not found" });
    }

    if (user.password !== password) {
        return res.json({ message: "Wrong password" });
    }

    res.status(200).json({
        message: "Login successful",
        user
    });

});
module.exports = router;