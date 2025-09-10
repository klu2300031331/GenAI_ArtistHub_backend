import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';


dotenv.config();
connectDB();


const app = express();


// Middleware
app.use(express.json());
app.use(cors());
app.use(helmet());


// Rate Limiter
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100 });
app.use(limiter);


// Routes
app.use('/api/auth', authRoutes);


// Root test
app.get('/', (req, res) => res.json({ status: 'ok', message: 'Backend running' }));


// Error handling
app.use((err, req, res, next) => {
console.error(err.stack);
res.status(500).json({ message: 'Internal Server Error' });
});


// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));