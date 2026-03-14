const Journal = require("../models/Journal");
const analyzeEmotion = require("../services/llmService");

exports.createEntry = async (req, res) => {
  const entry = new Journal(req.body);
  await entry.save();
  res.json(entry);
};

exports.getEntries = async (req, res) => {
  const journals = await Journal.find({
    userId: req.params.userId
  });

  res.json(journals);
};

exports.analyzeText = async (req, res) => {
  const text = req.body.text;
  const result = await analyzeEmotion(text);
  res.json(result);
};

exports.getInsights = async (req, res) => {

  const journals = await Journal.find({
    userId: req.params.userId
  });

  const totalEntries = journals.length;

  const emotions = journals.map(j => j.emotion);
  const ambience = journals.map(j => j.ambience);

  const topEmotion = emotions[0] || "calm";
  const mostUsedAmbience = ambience[0] || "forest";

  const keywords = journals.flatMap(j => j.keywords || []);

  res.json({
    totalEntries,
    topEmotion,
    mostUsedAmbience,
    recentKeywords: keywords.slice(-5)
  });
};