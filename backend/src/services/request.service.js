const axios = require("axios");
const historyServices = require("./history.service");

async function executeRequest({ url, method, headers, params, body }) {
    const startTime = Date.now();

    const response = await axios({
        url,
        method,
        headers,
        params,
        data: body,
        timeout: 15000
    });

    const result = {
        status: response.status,
        headers: response.headers,
        body: response.data,
        duration: Date.now() - startTime
    };

    await historyServices.saveHistory(url, method, result);

    return result;
};

module.exports = {
    executeRequest
}