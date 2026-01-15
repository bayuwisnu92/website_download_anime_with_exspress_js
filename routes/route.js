const express = require('express');
const {AnimeController,upload} = require('../controllers/animeController');
const EpisodeController = require('../controllers/episodeController');
const router = express.Router();
const path = require('path');
const downloadController = require('../controllers/downloadController');
const db = require('../db')

// route api
router.get('/api/anime', AnimeController.getAllAnime);
router.get('/api/anime/episodes', AnimeController.getAllAnimeAndEpisode);
router.get('/api/anime/episodes/:id', AnimeController.getAnimeAndEpisodeById);
router.get('/api/anime/:title', AnimeController.getAnimeById);
router.post('/api/anime',upload.single('cover_image'), AnimeController.createAnime);
router.get('/api/anime/:animeId/episodes', EpisodeController.getEpisodes);
router.post('/api/anime/:animeId/episodes',upload.single('cover_image'), EpisodeController.addEpisode);
router.get('/api/anime/downloadLink/:episode_id', downloadController.getDownload);

// route view
router.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../views/index.html'));
  });
router.get('/daftarAnime.html', (req, res) => {
    res.sendFile(path.join(__dirname, '../views/daftarAnime.html'));
  });
router.get('/detail.html', (req, res) => {
    res.sendFile(path.join(__dirname, '../views/detail.html'));
  });
router.get('/link.html', (req, res) => {
    res.sendFile(path.join(__dirname, '../views/link.html'));
  });
router.get('/dashboard.html', (req, res) => {
    res.sendFile(path.join(__dirname, '../views/dashboard.html'));
  });
router.get('/tambahEpisode.html', (req, res) => {
    res.sendFile(path.join(__dirname, '../views/tambahEpisode.html'));
  });

module.exports = router;