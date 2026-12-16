import express from 'express';
import cors from 'cors';
import { CLIENT_URL, PORT } from './config/env.js';
import { connectDB } from './config/db.js';
import userRoutes from './routes/userRoutes.js';
import chatRoutes from './routes/chatRoutes.js';
import communityRoutes from './routes/communityRoutes.js';
import creditRoutes from './routes/creditRoutes.js';

const app = express();
app.use(cors({ origin: CLIENT_URL }));
app.use(express.json());

app.use('/api', userRoutes);
app.use('/api/chats', chatRoutes);
app.use('/api/community', communityRoutes);
app.use('/api', creditRoutes);

await connectDB();
app.get("/", (req, res) => {
    res.send("QuickGPT Backend is running successfully!");
});
app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
