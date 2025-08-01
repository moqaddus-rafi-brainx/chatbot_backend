const { extractText } = require('../utils/extractor');
const { chunkText } = require('../utils/chunker');
const { getEmbedding, searchSimilarChunks, askOpenAI } = require('../utils/rag');

let vectorStore=[]; //memory
let chatHistory = [];


async function uploadFile(req, res) {
    const filePath = req.file.path;
    const originalName = req.file.originalname;//getting name to get the extension inside the function extractText
    const text = await extractText(filePath, originalName);
    const chunks = chunkText(text, 200); 
  
    vectorStore = [];
    chatHistory = [];
    for (const chunk of chunks) {
      const embedding = await getEmbedding(chunk);
      vectorStore.push({ chunk, embedding });
    }
    res.json({ message: 'Document processed and embeddings stored.', chunks: vectorStore.length });
}

async function askQuestion(req, res) {
    const question = req.body.question;
    const questionEmbedding = await getEmbedding(question);
    const topChunks = searchSimilarChunks(questionEmbedding, vectorStore, 6); 
   
    const answer = await askOpenAI(question, topChunks,chatHistory);
    chatHistory.push(`question: ${question}\nanswer: ${answer}`);
    res.json({ answer, context: topChunks });
  }

async function processText(req,res){
  const text=req.body.text;
  const chunks = chunkText(text, 200); 
    vectorStore = [];
    chatHistory = [];
    for (const chunk of chunks) {
      const embedding = await getEmbedding(chunk);
      vectorStore.push({ chunk, embedding });
    }
    res.json({ message: 'Text processed and embeddings stored.', chunks: vectorStore.length });
  

}

module.exports = {
    uploadFile,
    processText,
    askQuestion
}
  