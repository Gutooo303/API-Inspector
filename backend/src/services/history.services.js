const db = require("../database/db");

async function saveHistory(url, method, response) {
    const result = await db.query(
        "INSERT INTO tb_history (url, method, response) VALUES ($1, $2, $3) RETURNING *",
        [url, method, JSON.stringify(response)]
    );
    return result.rows[0];
};

async function getHistory(limit = 50, offset = 0) {
    const result = await db.query(
        "SELECT * FROM tb_history ORDER BY created_at DESC LIMIT $1 OFFSET $2",
        [limit, offset]
    );
    return result.rows;
};

module.exports = {
    saveHistory,
    getHistory
};