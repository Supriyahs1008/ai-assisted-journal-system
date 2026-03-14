const axios = require("axios");

module.exports = async function analyzeEmotion(text) {

  return {
    emotion: "calm",
    keywords: ["nature","peace"],
    summary: "User experienced relaxation during the session"
  };

};