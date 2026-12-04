const axios = require("axios");
const historyServices = require("./history.service");

async function executeRequest({ url, method, headers, params, body }) {
    const startTime = Date.now();

    console.log("[SVC] 3a. chamando Axios...");
    const response = await axios({
        url, method, headers, params, data: body, timeout: 15000
    });
    const axiosMs = Date.now() - startTime;
    console.log(`[SVC] 3b. Axios respondeu em ${axiosMs}ms (status ${response.status})`);

    const result = {
        status: response.status,
        headers: response.headers,
        body: response.data,
        duration: axiosMs
    };

    const dbStart = Date.now();
    console.log("[SVC] 4a. salvando no banco...");
    try {
        await historyServices.saveHistory(url, method, result);
    } catch (error) {
        error.origin = "database";
        throw error;
    }
    console.log(`[SVC] 4b. banco salvou em ${Date.now() - dbStart}ms`);

    return result;
}

module.exports = { executeRequest };
