const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const cors = require("cors");

dotenv.config();

const startServer = async () => {
    await connectDB(); // Wait for the database to connect

    const app = express();
    app.use(cors());
    app.use(express.json());

    app.get("/", (req,res) => {
        res.send("API is running...");
    })


    const taskRoutes = require("./router/TaskRouter");
    app.use("/api/tasks", taskRoutes);

    app.listen(process.env.PORT, () => {
        console.log(`Server is running on port ${process.env.PORT}`);
    })
}

startServer();
