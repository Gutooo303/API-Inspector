const requestService = require("../services/request.service");
async function executeRequest(req, res) {
    try {
        const { url, method, headers = {}, params = {}, body } = req.body;

        if (!url || !method) {
            return res.status(400).json({ error: "URL and method are required." });
        };

        const allowedMethods = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'];
        const normalizedMethod = method.toUpperCase();

        if (!allowedMethods.includes(normalizedMethod)) {
            return res.status(400).json({ error: "Invalid HTTP method." });
        };

        let parsedUrl;

        try {
            parsedUrl = new URL(url);
        } catch (error) {
            return res.status(400).json({ error: "Invalid URL." });
        }
    } catch (error) {
        if (error.response) {
            return res.status(error.response.status).json({
                error: "The requested API returned an unsuccessful status",
                status: error.response.status
            });
        }

        console.error("Error executing request:", error.message);

        return res.status(502).json({
            error: "Unable to reach the requested API"
        });
    }
};

module.exports = {
    executeRequest
};