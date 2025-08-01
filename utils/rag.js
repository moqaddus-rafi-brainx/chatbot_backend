const axios = require('axios');
const cosineSimilarity = require('compute-cosine-similarity');
require('dotenv').config();

async function getEmbedding(text) {
  const res = await axios.post('https://api.openai.com/v1/embeddings', {
    input: text,
    model: 'text-embedding-3-small'
  }, {
    headers: {
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
    }
  });
  return res.data.data[0].embedding;
};

function searchSimilarChunks(queryEmbedding, chunks, topK = 3) {
  const scored = chunks.map(({ chunk, embedding }) => ({
    chunk,
    score: cosineSimilarity(queryEmbedding, embedding)
  }));
  return scored.sort((a, b) => b.score - a.score).slice(0, topK).map(e => e.chunk);
};

async function askOpenAI(question, chunks,chatHistory) {
  const context = chunks.join('\n---\n');

  const res = await axios.post('https://api.openai.com/v1/chat/completions', {
    model: 'gpt-4o',
    messages: [
      { role: "system", content: "You are a helpful assistant that answers based on context or chat history if its a follow up question." },
      { role: "user", content: `Context:\n${context}\nChat History:\n${chatHistory}\nQuestion: ${question}\nAnswer:` }
    ]
  }, {
    headers: {
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
    }
  });

  return res.data.choices[0].message.content.trim();
};

module.exports = {
    getEmbedding,
    searchSimilarChunks,
    askOpenAI
}