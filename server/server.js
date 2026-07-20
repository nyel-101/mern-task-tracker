import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import connectDatabase from "./config/database.js";

import taskRoutes from "./routes/taskRoutes.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (request, response) => {
  response.json({ message: "Task Tracker API is running" });
});

app.use("/api/tasks", taskRoutes);

app.use((request, response) => {
  response.status(404).json({ message: "Route not found" });
});

const startServer = async () => {
  await connectDatabase();

  app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
  });
};

startServer();
