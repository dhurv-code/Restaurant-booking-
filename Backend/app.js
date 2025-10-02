import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { dbConnect } from './Database/dbConnect.js';
import { errorMiddleware } from './error/error.js';
import reservation from './Routes/reservation.js';

const app = express();
dotenv.config({ path: "./config/config.env" });

app.use(cors({
    origin: process.env.frontend_url,    // ✅ string, not array
    methods: ["POST", "GET"],           // allow GET too
    credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api', reservation);

dbConnect();

app.use(errorMiddleware);

app.listen(4000, () => {
    console.log("Server running on 4000");
});

export default app;
