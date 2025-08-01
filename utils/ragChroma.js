require('dotenv').config();
const { Chroma } = require("@langchain/community/vectorstores/chroma");
const { OpenAIEmbeddings } = require("@langchain/openai");


async function getEmbeddingUsingChroma(text,collectionName) {
    const vectorStore = await Chroma.fromTexts(
        text,
        [], // optional metadata for each doc
        new OpenAIEmbeddings({ openAIApiKey: process.env.OPENAI_API_KEY }),
        {
          collectionName: collectionName,
          
        }
      );
    return vectorStore;
};

async function getSimilarChunksUsingChroma(question,topK=6) {
    const relevantChunks = await Chroma.similaritySearch(question,topK);
    return relevantChunks;
};


module.exports = {
    getEmbeddingUsingChroma,
    getSimilarChunksUsingChroma
}

