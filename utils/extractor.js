const fs = require('fs');
const path = require('path');
const pdfParse = require('pdf-parse');
const mammoth = require('mammoth');
const WordExtractor = require('word-extractor');
const extractor = new WordExtractor();

async function extractText(filePath, originalName) {
  const ext = path.extname(originalName).toLowerCase();
  switch (ext) {
    case '.pdf': {
      const dataBuffer = fs.readFileSync(filePath);
      const pdfData = await pdfParse(dataBuffer);
      return pdfData.text;
    }
    case '.docx': {
      const result = await mammoth.extractRawText({ path: filePath });
      return result.value;
    }
    case '.txt': {
      return fs.readFileSync(filePath, 'utf8');
    }
    case '.doc': {
      const text = await extractor.extract(filePath);
      return text.getBody();
    }
    default: {
      throw new Error(`Unsupported file extension: ${ext}`);
    }
  }
};

module.exports = {
  extractText
};
