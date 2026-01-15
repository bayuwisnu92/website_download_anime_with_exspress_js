const EpisodeModel = require('../models/episodeModel');

class EpisodeController {
    static async getEpisodes(req, res) {
        try {
            const animeId = req.params.animeId;
            const episodes = await EpisodeModel.getEpisodesByAnimeId(animeId);
            res.json(episodes);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    static async addEpisode(req, res) {
        const { episode_number, title, release_date, duration } = req.body;
        const animeId = req.params.animeId;
    
        // Validasi input
        if (!episode_number || !title) {
            return res.status(400).json({ 
                error: "Episode number and title are required",
                received: req.body
            });
        }
    
        try {
            // Handle file upload
            const cover_image = req.file 
                ? `/images/${req.file.filename}`
                : '/default-cover.jpg';
    
            const episodeData = {
                anime_id: animeId,
                episode_number,
                title,
                release_date: release_date || new Date().toISOString(),
                cover_image,
                duration: duration || 24 // Default 24 menit
            };
    
            const episodeId = await EpisodeModel.addEpisode(episodeData);
            
            res.status(201).json({ 
                success: true,
                data: { 
                    id: episodeId, 
                    ...episodeData 
                }
            });
    
        } catch (error) {
            // Cleanup file jika ada error
            if (req.file) {
                const fs = require('fs');
                const path = require('path');
                try {
                    fs.unlinkSync(path.join(__dirname, '../public/images', req.file.filename));
                } catch (fileError) {
                    console.error('Failed to delete uploaded file:', fileError);
                }
            }
    
            console.error('Error adding episode:', error);
            res.status(500).json({ 
                success: false,
                error: error.message,
                details: process.env.NODE_ENV === 'development' ? error.stack : undefined
            });
        }
    }
}

module.exports = EpisodeController;