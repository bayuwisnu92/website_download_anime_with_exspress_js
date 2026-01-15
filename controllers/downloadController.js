const Download = require('../models/downloads');


class DownloadController {
    static async getDownload(req, res) {
        try {
            const episodeId = req.params.episode_id;
            const download = await Download.getDownloadById(episodeId);
            res.json(download);
        } catch (error) {
            console.error(error);
            res.status(500).send('Error mengambil data dari database');
        }
    }

}

module.exports = DownloadController;