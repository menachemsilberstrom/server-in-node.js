import { Router } from "express";
import {userModel} from "../models/user.model.js";
import becrypt from "bcrypt";
import {generateToken, verifyToken} from "../utils/token.js";

const router = Router();

router.get('/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await userModel.findOne({ email, password });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        const isMatch = await becrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid credentials" });
        }
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ message: "Error retrieving user", error });
    }
});

router.post('/register', async (req, res) => {
    try {
        const existingUser = await userModel.findOne({ email: req.body.email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }
        const hashedPassword = await becrypt.hash(req.body.password, 10);
        const newUser = new userModel({ ...req.body, password: hashedPassword });
        await newUser.save();
        const token = generateToken({ id: newUser._id });
        res.status(201).json({ ...newUser._doc, password: "********", token });
    } catch (error) {
        res.status(500).json({ message: "Error creating user", error });
    }
});


export default router;