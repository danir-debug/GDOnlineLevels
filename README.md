# GDOnlineLevels AI Chatbot

🤖 **Custom AI-powered Chatbot built from scratch with Neural Networks**

## Features

✨ **Custom Neural Network** - Fully implemented from scratch (no ML frameworks)
✨ **Text Processing** - Advanced tokenization and vectorization
✨ **REST API** - Complete API for chat interactions
✨ **Web Interface** - Beautiful chat UI
✨ **Conversation History** - Track all conversations
✨ **Model Persistence** - Save and load trained models

## Architecture

### Core Components

1. **Neural Network** (`src/ai/NeuralNetwork.js`)
   - Fully-connected layers
   - ReLU activation (hidden layers)
   - Softmax activation (output layer)
   - Backpropagation training

2. **Text Processor** (`src/ai/TextProcessor.js`)
   - Tokenization
   - Vocabulary building
   - Text vectorization
   - Sequence encoding

3. **AI Engine** (`src/ai/AI.js`)
   - Response generation
   - Conversation management
   - Model serialization

4. **Express Server** (`src/server.js`)
   - REST API endpoints
   - Chat interface
   - Model management

## Installation

### Prerequisites
- Node.js 14+
- npm

### Setup

```bash
# Clone repository
git clone https://github.com/danir-debug/GDOnlineLevels.git
cd GDOnlineLevels

# Install dependencies
npm install

# Train AI model
npm run train

# Start server
npm start
```

## API Endpoints

### POST `/api/chat`
Send a message to the AI

**Request:**
```json
{
  "message": "hello"
}
```

**Response:**
```json
{
  "success": true,
  "userMessage": "hello",
  "aiResponse": "Hi there friend",
  "confidence": 0.85,
  "category": 0
}
```

### GET `/api/history`
Get conversation history

**Response:**
```json
{
  "success": true,
  "history": [
    {
      "role": "user",
      "content": "hello",
      "timestamp": 1234567890
    }
  ],
  "count": 1
}
```

### POST `/api/clear`
Clear conversation history

### GET `/api/info`
Get AI info and stats

### POST `/api/save`
Save trained model

### POST `/api/load`
Load trained model

### GET `/api/health`
Health check

## Training Data

Training data is stored in `data/training-data.json`:

```json
[
  { "input": "hello", "category": 0 },
  { "input": "what is geometry dash", "category": 1 }
]
```

## Web Interface

Access the chat interface at `http://localhost:3000`

Features:
- Real-time chat
- Message history display
- Confidence scores
- Clear conversation button
- Responsive design

## Project Structure

```
GDOnlineLevels/
├── src/
│   ├── ai/
│   │   ├── NeuralNetwork.js    # Neural network implementation
│   │   ├── TextProcessor.js    # Text processing
│   │   └── AI.js               # Main AI engine
│   ├── server.js               # Express server
│   └── train.js                # Training script
├── public/
│   ├── index.html              # Chat interface
│   ├── styles.css              # Styling
│   └── script.js               # Frontend logic
├── data/
│   └── training-data.json      # Training dataset
├── models/
│   └── ai-model.json           # Saved AI model
└── package.json
```

## Development

### Run with auto-reload
```bash
npm run dev
```

### Train AI
```bash
npm run train
```

### Test
```bash
npm test
```

## Neural Network Details

- **Input Layer**: Vocabulary size (vectorized text)
- **Hidden Layers**: 128 neurons → 64 neurons
- **Output Layer**: Category classification
- **Activation**: ReLU (hidden) → Softmax (output)
- **Loss**: Cross-entropy
- **Optimizer**: Gradient descent

## Improving the AI

1. **Add more training data** in `data/training-data.json`
2. **Adjust network architecture** in `src/ai/AI.js`
3. **Tweak learning rate** in `NeuralNetwork.js`
4. **Increase epochs** in `train.js`

## Performance

- Inference: ~1-5ms per message
- Training: ~30s for 100 epochs on 20 samples
- Memory: ~50MB

## License

MIT

## Author

Built by danir-debug

---

**Made with ❤️ from scratch**
