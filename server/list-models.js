const axios = require("axios");
require("dotenv").config();

async function listModels() {
  try {
    const response = await axios.get(
      `https://generativelanguage.googleapis.com/v1/models?key=${process.env.GEMINI_KEY}`
    );

    console.log("Available Models:");
    response.data.models.forEach(model => {
      console.log(model.name);
    });

  } catch (error) {
    console.error("Error listing models:", error.response?.data || error.message);
  }
}

listModels();