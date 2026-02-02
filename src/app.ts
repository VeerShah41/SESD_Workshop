import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import todocontroller from './controller/todo.controller';

interface app_interface {
    start(): void;
    connectDB(): void;
    initializeRoutes(): void;
}

class App implements app_interface {
    port: number;
    app: express.Application;

    constructor() {
        this.port = 4000;
        this.app = express();
        this.app.use(cors()); // Enable CORS for all routes
        this.app.use(express.json()); // Add middleware to parse JSON
        this.connectDB();
        this.initializeRoutes();
        this.start();
    }

    start(): void {
        this.app.listen(this.port, () => {
            console.log(`Server is running on port localhost:${this.port}`);
        });
    }

    async connectDB(): Promise<void> {
        try {
            // Replace with your actual MongoDB connection string
            const mongoURI = process.env.MONGO_URI || "mongodb://localhost:27017/todolist";
            await mongoose.connect(mongoURI);
            console.log("Connected to the database successfully");
        } catch (error) {
            console.error("Database connection failed:", error);
        }
    }

    initializeRoutes(): void {
        this.app.use('/api', todocontroller);
        console.log("Routes initialized");
    }
}

export default App; 