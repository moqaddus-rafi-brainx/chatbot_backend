const express = require('express');
const router = express.Router();
const multer = require('multer');
const upload = multer({ dest: '/tmp/' });
const { uploadFile, askQuestion,processText } = require('../controllers/chatbot');

//Upload and process file
router.post('/upload', upload.single('file'), uploadFile);

// Ask a question
router.post('/ask', askQuestion);

router.post('/process-text',processText);

module.exports = router;
