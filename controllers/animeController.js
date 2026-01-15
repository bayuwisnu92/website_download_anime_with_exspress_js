const Anime = require('../models/anime');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { release } = require('os');
const upload = multer({
    storage: multer.diskStorage({
        destination: (req, file, cb) => {
            cb(null, path.join(__dirname, '../public/images'));
        },
        filename: (req, file, cb) => {
            cb(null, Date.now() + path.extname(file.originalname));
        }
    }),
    fileFilter: (req, file, cb) => {
        const filetypes = /jpeg|jpg|png|gif/;
        const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
        const mimetype = filetypes.test(file.mimetype);
        
        if (mimetype && extname) {
            return cb(null, true);
        } else {
            cb('Error: Images only!');
        }
    },
    limits: { fileSize: 2 * 1024 * 1024 } // 2MB
});


class AnimeController {
    static async getAllAnime(req, res) {
        try {
            const anime = await Anime.getAllAnime();
            res.json(anime);
        } catch (error) {
            console.error(error);
            res.status(500).send('Error mengambil data dari database');
        }
    }
    static async getAllAnimeAndEpisode(req, res) {
        try {
            const animeMap = {};
            const anime = await Anime.getAnimeAndEpisode();
            anime.forEach(row => {
                if (!animeMap[row.anime_id]) {
                    animeMap[row.anime_id] = {
                        id: row.anime_id,
                        title: row.title,
                        status: row.status,
                        release_date: row.anime_release_date,
                        cover_image: row.anime_cover_image,
                        episodes: []
                    };
                }
                if (row.episode_id) {
                    animeMap[row.anime_id].episodes.push({
                        id: row.episode_id,
                        episode_number: row.episode_number,
                        duration: row.duration,
                        release_date: row.episode_release_date,
                        cover_image: row.episode_cover_image
                    });
                }
            });
            const result = Object.values(animeMap);
            res.json(result);
        } catch (error) {
            console.error(error);
            res.status(500).send('Error mengambil data dari database');
        }
    }
    static async getAnimeAndEpisodeById(req, res) {
        try {
            const rows = await Anime.getAnimeAndEpisodeById(req.params.id);
            if (rows.length === 0) {
                return res.status(404).json({ message: 'Anime tidak ditemukan' });
            }

            const anime = {
                anime_id: rows[0].anime_id,
                title: rows[0].title,
                description:rows[0].description,
                cover_image: rows[0].anime_cover_image,
                episodes: []
            };

            rows.forEach(row => {
                if (row.episode_id) {
                    anime.episodes.push({
                        episode_id: row.episode_id,
                        episode_number: row.episode_number,
                        release_date: row.release_date,
                        cover_image: row.episode_cover_image
                    });
                }
            });

            res.json(anime);
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Terjadi kesalahan server' });
        }
    }
    
    static async createAnime(req, res) {
        try {
            const { title, description, status } = req.body;
            
            // Validasi input
            if (!title || !description || !status) {
                return res.status(400).json({ error: 'All fields are required' });
            }
    
            // Handle file upload
            const cover_image = req.file 
            ? `/images/${req.file.filename}`
            : '/default-cover.jpg';
            const release_date = new Date().toISOString();
    
            const animeData = { title, description, cover_image, release_date, status };
            const newAnimeId = await Anime.createAnime(animeData);
            
            res.status(201).json({ 
                success: true,
                data: { id: newAnimeId, ...animeData }
            });
        } catch (error) {
            // Hapus file yang sudah diupload jika ada error
            if (req.file) {
                fs.unlinkSync(req.file.path);

            }
            res.status(500).json({ 
                success: false,
                error: error.message 
            });
        }
    }
    static async getAnimeById(req, res) {
        try {
            const { title } = req.params;
            const anime = await Anime.getAnimeById(title);
            if (!anime) {
                return res.status(404).json({ message: 'Anime tidak ditemukan' });
            }
            res.json(anime);
        } catch (error) {
            console.error(error);
            res.status(500).send('Error mengambil data dari database');
        }
    }
    static async updateAnime(req, res) {
        try {
            const { animeId } = req.params;
            const updatedAnime = await Anime.updateAnime(animeId, req.body);
            if (!updatedAnime) {
                return res.status(404).json({ message: 'Anime tidak ditemukan' });
            }
            res.json(updatedAnime);
        } catch (error) {
            console.error(error);
            res.status(500).send('Error memperbarui data di database');
        }
    }
    static async deleteAnime(req, res) {
        try {
            const { id } = req.params;
            const anime = await Anime.deleteAnime(id);
            res.json(anime);
        } catch (error) {
            console.error(error);
            res.status(500).send('Error menghapus data dari database');
        }
    }

}

module.exports = {AnimeController, upload};