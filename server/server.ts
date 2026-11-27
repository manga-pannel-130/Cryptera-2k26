// Use the CommonJS style import for Express to avoid the module default issue
// We still import 'Express' for the type definition
import express, { Express } from 'express'; 
import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
import cors from 'cors';

dotenv.config();
// Instantiate Express using the correct function reference
const app: Express = express(); 

const localOrigins = [
    'http://localhost:5173', 'http://localhost:5174', 'http://localhost:5175',
    'http://127.0.0.1:5173', 'http://127.0.0.1:5174', 'http://127.0.0.1:5175',
];
const configuredOrigins = (process.env.FRONTEND_ORIGIN || '')
    .split(',')
    .map(origin => origin.trim())
    .filter(Boolean);

// Allow the production site through FRONTEND_ORIGIN while keeping local development origins.
app.use(cors({
    origin: [...localOrigins, ...configuredOrigins],
    credentials: true,
}));

app.use(express.json()); // Body parser for raw JSON
app.get('/healthz', (_req, res) => res.status(200).json({ status: 'ok' }));

// Routes will be dynamically imported after DB connection to avoid circular ESM/CJS issues

const PORT = process.env.PORT || 5000;

// Connect to MongoDB and start the server
mongoose.connect(process.env.MONGO_URI!)
.then(async () => {
    console.log('MongoDB connected');

    // Dynamically import route modules here to avoid circular require/ESM errors
    try {
        // Use CommonJS require to load TypeScript modules under ts-node-dev
        // Attempt to support both `module.exports =` and `export default` styles
        // by checking `.default` first.
        // Note: keep the require paths extensionless so ts-node-dev handles transpilation.
        const authMod = require('./routes/auth');
        const eventMod = require('./routes/event');
        const contactMod = require('./routes/contact');
        const userMod = require('./routes/user');

        const authRoutes = authMod.default || authMod;
        const eventRoutes = eventMod.default || eventMod;
        const contactRoutes = contactMod.default || contactMod;
            const userRoutes = userMod.default || userMod;

        app.use('/api/auth', authRoutes);
        app.use('/api/events', eventRoutes);
        app.use('/api/contact', contactRoutes);
        app.use('/api/users', userRoutes);
    } catch (importErr) {
        console.error('Error requiring routes:', importErr);
        throw importErr;
    }

    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
})
.catch(err => console.log(err));
