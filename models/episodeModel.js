const pool = require('../db');

class EpisodeModel {
    static async getEpisodesByAnimeId(animeId) {
        const [rows] = await pool.query(
            'SELECT * FROM episodes WHERE anime_id = ? ORDER BY episode_number ASC',
            [animeId]
        );
        return rows;
    }

    static async addEpisode(episodeData) {
        // 1. Destructuring dengan default values
        const { 
            anime_id, 
            episode_number, 
            title,
            release_date, 
            cover_image = '/default-episode-cover.jpg', // default cover
            duration = 24 // default duration 24 menit
        } = episodeData;
        

    
        // 2. Validasi input
        if (!anime_id || !episode_number || !title) {
            throw new Error('Missing required fields: anime_id, episode_number, or title');
        }
    
        if (isNaN(parseInt(episode_number))) {
            throw new Error('Episode number must be a number');
        }
    
        // 3. Transaction handling untuk operasi terkait
        const connection = await pool.getConnection();
        try {
            await connection.beginTransaction();
    
            // 4. Cek duplikasi episode number
            const [existing] = await connection.query(
                'SELECT id FROM episodes WHERE anime_id = ? AND episode_number = ?',
                [anime_id, episode_number]
            );
    
            if (existing.length > 0) {
                throw new Error(`Episode ${episode_number} already exists for this anime`);
            }
    
            // 5. Eksekusi query utama
            const [result] = await connection.query(
                `INSERT INTO episodes (
                    anime_id, 
                    episode_number, 
                    title,
                    release_date, 
                    cover_image, 
                    duration
                ) VALUES (?, ?, ?, ?, ?, ?)`,  // 5 parameter sesuai kolom
                [anime_id, episode_number, title, release_date, cover_image, duration]
            );
    
            await connection.commit();
            return result.insertId;
    
        } catch (error) {
            await connection.rollback();
            throw error; // Re-throw untuk ditangkap oleh controller
        } finally {
            connection.release();
        }
    }
}
module.exports = EpisodeModel;