import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Example API route
app.get('/api/welcome', (_req, res) => {
    res.json({
        message: 'Welcome to AI001',
        version: '1.0.0',
        features: [
            { icon: '⚡', title: 'Lightning Fast', description: 'Built with Vite + React for blazing performance' },
            { icon: '🎨', title: 'Beautiful UI', description: 'Tailwind CSS v4 with premium glassmorphism design' },
            { icon: '🔒', title: 'Secure Backend', description: 'Express + Node.js with robust API architecture' },
            { icon: '🚀', title: 'Production Ready', description: 'TypeScript end-to-end with modern tooling' },
        ],
    });
});

app.listen(PORT, () => {
    console.log(`✨ Server running on http://localhost:${PORT}`);
});
