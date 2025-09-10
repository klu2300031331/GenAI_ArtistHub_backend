import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';


const signToken = (user) => {
const payload = { id: user._id, name: user.name, email: user.email, role: user.role };
return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
};


// @desc Signup
export const signup = async (req, res) => {
try {
const { name, email, password, role } = req.body;
if (!name || !email || !password) return res.status(400).json({ message: 'Missing required fields' });


const existing = await User.findOne({ email });
if (existing) return res.status(409).json({ message: 'Email already registered' });


const hashed = await bcrypt.hash(password, 10);
const user = new User({ name, email, password: hashed, role });
await user.save();


const token = signToken(user);
res.status(201).json({ message: 'User created', user: user.toJSON(), token });
} catch (err) {
console.error(err);
res.status(500).json({ message: 'Server error' });
}
};


// @desc Login
export const login = async (req, res) => {
try {
const { email, password } = req.body;
const user = await User.findOne({ email });
if (!user) return res.status(401).json({ message: 'Invalid credentials' });


const match = await bcrypt.compare(password, user.password);
if (!match) return res.status(401).json({ message: 'Invalid credentials' });


const token = signToken(user);
res.json({ message: 'Login successful', user: user.toJSON(), token });
} catch (err) {
console.error(err);
res.status(500).json({ message: 'Server error' });
}
};


// @desc Get current user
export const getMe = async (req, res) => {
try {
const user = await User.findById(req.user.id).select('-password');
if (!user) return res.status(404).json({ message: 'User not found' });
res.json({ user });
} catch (err) {
console.error(err);
res.status(500).json({ message: 'Server error' });
}
};