const { db } = require('../config/db');
const path = require('path');
const fs = require('fs');

exports.uploadFile = (req, res) => {
  const { filename, size } = req.file;
  const filepath = path.join('uploads', filename);
  db.run('INSERT INTO documents (filename, filepath, filesize) VALUES (?, ?, ?)',
    [filename, filepath, size],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: 'File uploaded successfully', id: this.lastID });
    });
};

exports.listFiles = (req, res) => {
  db.all('SELECT * FROM documents', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
};

exports.downloadFile = (req, res) => {
  const id = req.params.id;
  db.get('SELECT * FROM documents WHERE id = ?', [id], (err, row) => {
    if (err || !row) return res.status(404).json({ error: 'File not found' });
    res.download(path.resolve(row.filepath));
  });
};

exports.deleteFile = (req, res) => {
  const id = req.params.id;
  db.get('SELECT * FROM documents WHERE id = ?', [id], (err, row) => {
    if (err || !row) return res.status(404).json({ error: 'File not found' });
    fs.unlinkSync(path.resolve(row.filepath));
    db.run('DELETE FROM documents WHERE id = ?', [id]);
    res.json({ message: 'File deleted successfully' });
  });
};
