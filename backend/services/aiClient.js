const axios = require('axios');
const FormData = require('form-data');

const PYTHON_AI_SERVICE_URL = process.env.PYTHON_AI_SERVICE_URL; // e.g., http://localhost:5001

async function callPythonAIService(fileBuffer, mimeType) {
  try {
    const formData = new FormData();
    formData.append('file', fileBuffer, {
      filename: 'upload',
      contentType: mimeType
    });

    const response = await axios.post(`${PYTHON_AI_SERVICE_URL}/classify`, formData, {
      headers: formData.getHeaders(),
      timeout: 30000, // 30 seconds
    });

    // The Python microservice should return { tags: [...], category: "..." }
    return response.data.tags || [];
  } catch (err) {
    console.error('❌ AI service call failed:', err.message);
    return []; // fallback to empty tags
  }
}

module.exports = { callPythonAIService };
