import express from "express";
import cors from "cors";
import todoRoutes from "./routes/todo";
import { errorHandler } from "./middleware/errorHandler";
import { logger } from "./utils/logger";
import dotenv from "dotenv";

const app = express();
dotenv.config();
app.use(cors());
app.use(express.json());
app.use(logger);

app.use("/todos", todoRoutes);

app.use(errorHandler);

export default app;
