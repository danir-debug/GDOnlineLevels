/**
 * Main AI Chatbot Engine
 * Combines neural network, text processing, and response generation
 */

const NeuralNetwork = require('./NeuralNetwork');
const TextProcessor = require('./TextProcessor');
const fs = require('fs');
const path = require('path');

class AI {
  constructor() {
    this.textProcessor = new TextProcessor();
    this.network = null;
    this.responseTemplates = [
      "That's interesting! Tell me more about {topic}.",
      "I see. So you're interested in {topic}?",
      "Cool! {topic} is really fascinating.",
      "I understand. {topic} is important.",
      "Got it. How does {topic} affect you?",
    ];
    this.conversationHistory = [];
    this.maxHistoryLength = 10;
  }

  /**
   * Initialize AI with training data
   */
  async initialize(trainingDataPath) {
    try {
      const data = JSON.parse(
        fs.readFileSync(trainingDataPath, 'utf-8')
      );
      const texts = data.map((item) => item.input);
      this.textProcessor.buildVocabulary(texts);

      // Initialize network
      this.network = new NeuralNetwork(
        this.textProcessor.getVocabSize(),
        [128, 64],
        data.length > 0
          ? Math.max(...data.map((d) => d.category))
          : 10
      );

      console.log('✅ AI initialized successfully');
    } catch (error) {
      console.error('❌ Failed to initialize AI:', error.message);
    }
  }

  /**
   * Train the network
   */
  train(trainingDataPath, epochs = 50) {
    try {
      const data = JSON.parse(
        fs.readFileSync(trainingDataPath, 'utf-8')
      );

      const inputs = data.map((item) =>
        this.textProcessor.textToVector(item.input)
      );

      const targets = data.map((item) => {
        const target = new Array(this.network.outputSize).fill(0);
        target[item.category] = 1;
        return target;
      });

      console.log(`🚀 Training on ${data.length} examples...`);
      this.network.train(inputs, targets, epochs);
      console.log('✅ Training completed');
    } catch (error) {
      console.error('❌ Training failed:', error.message);
    }
  }

  /**
   * Generate response
   */
  generateResponse(userInput) {
    const vector = this.textProcessor.textToVector(userInput);
    const { prediction, confidence } = this.network.predict(vector);

    // Extract topic from user input
    const tokens = this.textProcessor.tokenize(userInput);
    const topic =
      tokens.length > 0 ? tokens[0] : 'that';

    // Select response template
    const templateIndex = prediction % this.responseTemplates.length;
    const template = this.responseTemplates[templateIndex];
    const response = template.replace('{topic}', topic);

    return {
      message: response,
      confidence: confidence.toFixed(3),
      category: prediction,
    };
  }

  /**
   * Process conversation with history
   */
  chat(userInput) {
    // Add to history
    this.conversationHistory.push({
      role: 'user',
      content: userInput,
      timestamp: Date.now(),
    });

    // Keep history size manageable
    if (this.conversationHistory.length > this.maxHistoryLength) {
      this.conversationHistory.shift();
    }

    // Generate response
    const response = this.generateResponse(userInput);

    // Add AI response to history
    this.conversationHistory.push({
      role: 'ai',
      content: response.message,
      timestamp: Date.now(),
    });

    return response;
  }

  /**
   * Get conversation history
   */
  getHistory() {
    return this.conversationHistory;
  }

  /**
   * Save model
   */
  save(modelPath) {
    const model = {
      network: this.network.toJSON(),
      textProcessor: this.textProcessor.toJSON(),
    };

    const dir = path.dirname(modelPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    fs.writeFileSync(modelPath, JSON.stringify(model, null, 2));
    console.log(`💾 Model saved to ${modelPath}`);
  }

  /**
   * Load model
   */
  static load(modelPath) {
    const modelData = JSON.parse(fs.readFileSync(modelPath, 'utf-8'));
    const ai = new AI();
    ai.network = NeuralNetwork.fromJSON(modelData.network);
    ai.textProcessor = TextProcessor.fromJSON(modelData.textProcessor);
    console.log(`📂 Model loaded from ${modelPath}`);
    return ai;
  }
}

module.exports = AI;
