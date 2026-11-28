const historyServices = require("../services/history.services");

async function getHistory(req, res) {
    try {
        const limit = Math.min(Math.max(Number(req.query.limit) || 50, 1), 100);
        const offset = Math.max(Number(req.query.offset) || 0, 0);
        const history = await historyServices.getHistory(limit, offset);
        res.json(history);
    } catch (error) {
        console.error("Error fetching history:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};

module.exports = {
    getHistory
};