require("dotenv").config();

const express = require("express");
const cors = require("cors");

const historyRoutes = require("./src/routes/history.routes");
const requestRoutes = require("./src/routes/request.routes");
const historyService = require("./src/services/history.service");

const app = express();

app.use(cors({
    origin: "https://apiinspector.vercel.app"
}));
app.use(express.json());

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "online",
        message: "API Inspector is running"
    });
});

app.use("/api/history", historyRoutes);
app.use("/api/request", requestRoutes);

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
    console.log(`API Inspector running on port ${PORT}`);
});