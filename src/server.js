/**
 * Express Server with AI Chatbot API
 */

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const AI = require('./ai/AI');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

// Initialize AI
let ai = new AI();

// Routes

/**
 * Health check
 */
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'AI Server is running',
    timestamp: new Date(),
  });
});

/**
 * Chat endpoint
 */
app.post('/api/chat', (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const response = ai.chat(message);

    res.json({
      success: true,
      userMessage: message,
      aiResponse: response.message,
      confidence: response.confidence,
      category: response.category,
    });
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * Get conversation history
 */
app.get('/api/history', (req, res) => {
  try {
    const history = ai.getHistory();
    res.json({
      success: true,
      history: history,
      count: history.length,
    });
  } catch (error) {
    console.error('History error:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * Clear history
 */
app.post('/api/clear', (req, res) => {
  try {
    ai.conversationHistory = [];
    res.json({
      success: true,
      message: 'Conversation cleared',
    });
  } catch (error) {
    console.error('Clear error:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * Get AI info
 */
app.get('/api/info', (req, res) => {
  try {
    res.json({
      success: true,
      aiName: 'GDOnlineLevels AI',
      version: '1.0.0',
      vocabSize: ai.textProcessor.getVocabSize(),
      networkLayers: ai.network ? ai.network.layers.length : 0,
      conversationLength: ai.conversationHistory.length,
    });
  } catch (error) {
    console.error('Info error:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * Save model
 */
app.post('/api/save', (req, res) => {
  try {
    const modelPath = process.env.AI_MODEL_PATH || './models/ai-model.json';
    ai.save(modelPath);
    res.json({
      success: true,
      message: 'Model saved successfully',
      path: modelPath,
    });
  } catch (error) {
    console.error('Save error:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * Load model
 */
app.post('/api/load', (req, res) => {
  try {
    const modelPath = process.env.AI_MODEL_PATH || './models/ai-model.json';
    ai = AI.load(modelPath);
    res.json({
      success: true,
      message: 'Model loaded successfully',
      path: modelPath,
    });
  } catch (error) {
    console.error('Load error:', error);
    res.status(500).json({ error: error.message });
  }
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

// Initialize and start server
(async () => {
  try {
    const trainingDataPath =
      process.env.TRAINING_DATA_PATH || './data/training-data.json';
    await ai.initialize(trainingDataPath);

    app.listen(PORT, () => {
      console.log(`\n🤖 AI Server is running on http://localhost:${PORT}`);
      console.log(`📡 API endpoints available at http://localhost:${PORT}/api`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
})();

module.exports = app;
