const requestService = require("../services/request.service");

async function executeRequest(req, res) {
    const t0 = Date.now();
    console.log("[REQ] 1. entrou no controller");

    try {
        const { url, method, headers = {}, params = {}, body } = req.body;

        if (!url || !method) {
            return res.status(400).json({ error: "URL and method are required." });
        }

        const allowedMethods = ["GET", "POST", "PUT", "PATCH", "DELETE"];
        const normalizedMethod = method.toUpperCase();

        if (!allowedMethods.includes(normalizedMethod)) {
            return res.status(400).json({ error: "Invalid HTTP method." });
        }

        try {
            new URL(url);
        } catch (error) {
            return res.status(400).json({ error: "Invalid URL." });
        }

        console.log(`[REQ] 2. validação ok (+${Date.now() - t0}ms)`);

        const result = await requestService.executeRequest({
            url, method: normalizedMethod, headers, params, body
        });

        console.log(`[REQ] 5. service terminou (+${Date.now() - t0}ms), enviando resposta`);
        return res.json(result);
    } catch (error) {
        console.error(`[REQ] ERRO (+${Date.now() - t0}ms) origem=${error.origin || "desconhecida"}:`, error.message);

        if (error.origin === "database") {
            return res.status(500).json({ error: "Failed to save request history" });
        }

        if (error.response) {
            return res.status(error.response.status).json({
                error: "The requested API returned an unsuccessful status",
                status: error.response.status
            });
        }

        return res.status(502).json({ error: "Unable to reach the requested API" });
    }
}

module.exports = { executeRequest };
