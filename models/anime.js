const pool = require('../db');

class Anime {
    static async getAllAnime() {
        const [rows] = await pool.query(`
            SELECT a.*, COUNT(e.id) as episode_count 
            FROM anime a 
            LEFT JOIN episodes e ON a.id = e.anime_id 
            GROUP BY a.id
        `);
        return rows;
    };

    static async getAnimeAndEpisode() {
        const [rows] = await pool.query(
            `SELECT 
                a.id AS anime_id,
                a.title,
                a.status,
                a.release_date AS anime_release_date,
                a.cover_image AS anime_cover_image,
                e.id AS episode_id,
                e.episode_number,
                e.duration,
                e.release_date AS episode_release_date,
                e.cover_image AS episode_cover_image
            FROM anime a
            LEFT JOIN episodes e ON a.id = e.anime_id`
        );
        
        return rows;
    }
    static async getAnimeAndEpisodeById(id) {
        const [rows] = await pool.query(
            `SELECT 
                a.id AS anime_id,
                a.title,
                a.description,
                a.status,
                a.cover_image AS anime_cover_image,
                e.id AS episode_id,
                e.episode_number,
                e.release_date,
                e.cover_image AS episode_cover_image
    FROM anime a
    LEFT JOIN episodes e ON a.id = e.anime_id
    WHERE a.id = ?`, [id]
        );
        
        return rows;
    }
    
    static async createAnime(animeData) {
        const requiredFields = ['title', 'description', 'status'];
        for (const field of requiredFields) {
            if (!animeData[field]) {
                throw new Error(`${field} is required`);
            }
        }
    
        const [result] = await pool.query(
            'INSERT INTO anime (title, description, cover_image, release_date, status) VALUES (?, ?, ?, ?, ?)',
            [animeData.title, animeData.description, animeData.cover_image, animeData.release_date, animeData.status]
        );
        return result.insertId;
    }

    static async updateAnime(id, nama, gambar, durasi) {
        const [result] = await db.query('UPDATE anime SET nama = ?, gambar = ?, durasi = ? WHERE id = ?', [nama, gambar, durasi, id]);
        return result;
    };

    static async deleteAnime(id) {
        const [result] = await db.query('DELETE FROM anime WHERE id = ?', [id]);
        return result;
    };

    static async getAnimeById(title) {
        const [rows] = await pool.query('SELECT * FROM anime WHERE title = ?', [title]);
        return rows[0];
    };
}

module.exports = Anime;