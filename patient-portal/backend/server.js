const express = require('express');
const cors = require('cors');
const path = require('path');
const documentsRouter = require('./routes/documents');
const { initDB } = require('./config/db');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/documents', documentsRouter);

initDB();
const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
