const pool = require('../db');


class Download {
    static async getDownloadById(episode_id) {
        const [rows] = await pool.query(
            `SELECT * FROM episode_downloads WHERE episode_id = ?`, [episode_id] 
        ) 
        return rows;
    }
}

module.exports = Download;