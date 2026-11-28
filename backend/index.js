const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const routes = require("./src/routes/routes");

const app = express();
dotenv.config();

app.use(cors());
app.use(express.json());
app.use('/api', routes);

const PORT = process.env.PORT || 8080;

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "online",
        message: "API Inspector is running"
    });
});

app.listen(PORT, () => {
    console.log(`API Inspector running on port ${PORT}`);
});