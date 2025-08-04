const express = require('express');
const router = express.Router();
const { uploadFile, listFiles, downloadFile, deleteFile } = require('../controllers/documentsController');
const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, '../uploads')),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage, fileFilter: (req, file, cb) => {
  if (file.mimetype !== 'application/pdf') return cb(new Error('Only PDFs allowed'));
  cb(null, true);
}});

router.post('/upload', upload.single('file'), uploadFile);
router.get('/', listFiles);
router.get('/:id', downloadFile);
router.delete('/:id', deleteFile);

module.exports = router;
