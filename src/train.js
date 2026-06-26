/**
 * AI Training Script
 */

const AI = require('./ai/AI');
const fs = require('fs');
const path = require('path');

(async () => {
  console.log('🚀 Starting AI Training...\n');

  // Create directories if they don't exist
  ['./data', './models'].forEach((dir) => {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  });

  // Check if training data exists
  const trainingDataPath = './data/training-data.json';
  if (!fs.existsSync(trainingDataPath)) {
    console.log('📝 Creating default training data...');

    const defaultTrainingData = [
      { input: 'hello how are you', category: 0 },
      { input: 'hi there friend', category: 0 },
      { input: 'hey whats up', category: 0 },
      { input: 'good morning', category: 0 },
      { input: 'what is geometry dash', category: 1 },
      { input: 'tell me about gd', category: 1 },
      { input: 'how to play geometry dash', category: 1 },
      { input: 'best gd levels', category: 1 },
      { input: 'how to beat a level', category: 2 },
      { input: 'tips for jumping', category: 2 },
      { input: 'practice mode help', category: 2 },
      { input: 'difficult level advice', category: 2 },
      { input: 'thank you so much', category: 3 },
      { input: 'thanks for helping', category: 3 },
      { input: 'appreciate your help', category: 3 },
      { input: 'you are awesome', category: 3 },
      { input: 'goodbye see you later', category: 4 },
      { input: 'bye talk to you soon', category: 4 },
      { input: 'catch you later', category: 4 },
      { input: 'farewell friend', category: 4 },
    ];

    fs.writeFileSync(
      trainingDataPath,
      JSON.stringify(defaultTrainingData, null, 2)
    );
    console.log(`✅ Training data created at ${trainingDataPath}\n`);
  }

  // Initialize and train AI
  const ai = new AI();
  await ai.initialize(trainingDataPath);

  console.log('\n🧠 Training Neural Network...\n');
  ai.train(trainingDataPath, 100);

  // Save model
  const modelPath = './models/ai-model.json';
  ai.save(modelPath);

  // Test the AI
  console.log('\n🧪 Testing AI...\n');
  const testMessages = [
    'hello',
    'what is geometry dash',
    'how to beat a level',
    'thank you',
    'goodbye',
  ];

  testMessages.forEach((msg) => {
    const response = ai.chat(msg);
    console.log(`\nUser: ${msg}`);
    console.log(`AI: ${response.message}`);
    console.log(`Confidence: ${response.confidence}`);
  });

  console.log('\n✅ Training completed!');
  console.log(`📂 Model saved to ${modelPath}`);
  console.log(`\n📡 Run 'npm start' to start the server\n`);
})();
