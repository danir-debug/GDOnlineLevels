/**
 * Custom Neural Network Implementation
 * Simple fully-connected neural network for text processing
 */

class NeuralNetwork {
  constructor(inputSize, hiddenSizes, outputSize, learningRate = 0.01) {
    this.inputSize = inputSize;
    this.hiddenSizes = hiddenSizes;
    this.outputSize = outputSize;
    this.learningRate = learningRate;

    // Initialize weights and biases
    this.layers = [];
    this.initializeLayers();
  }

  /**
   * Initialize network layers
   */
  initializeLayers() {
    const layerSizes = [
      this.inputSize,
      ...this.hiddenSizes,
      this.outputSize,
    ];

    for (let i = 0; i < layerSizes.length - 1; i++) {
      const layer = {
        weights: this.randomMatrix(
          layerSizes[i],
          layerSizes[i + 1]
        ),
        biases: new Array(layerSizes[i + 1]).fill(0).map(() => Math.random() * 0.1),
        activation: i === layerSizes.length - 2 ? 'softmax' : 'relu',
      };
      this.layers.push(layer);
    }
  }

  /**
   * Create random matrix
   */
  randomMatrix(rows, cols) {
    return Array(rows)
      .fill(0)
      .map(() =>
        Array(cols)
          .fill(0)
          .map(() => (Math.random() - 0.5) * 2)
      );
  }

  /**
   * ReLU activation function
   */
  relu(x) {
    return Math.max(0, x);
  }

  /**
   * ReLU derivative
   */
  reluDerivative(x) {
    return x > 0 ? 1 : 0;
  }

  /**
   * Softmax activation
   */
  softmax(arr) {
    const maxVal = Math.max(...arr);
    const exp = arr.map((x) => Math.exp(x - maxVal));
    const sum = exp.reduce((a, b) => a + b);
    return exp.map((x) => x / sum);
  }

  /**
   * Matrix multiplication
   */
  matrixMultiply(a, b) {
    const result = Array(a.length)
      .fill(0)
      .map(() => Array(b[0].length).fill(0));

    for (let i = 0; i < a.length; i++) {
      for (let j = 0; j < b[0].length; j++) {
        for (let k = 0; k < b.length; k++) {
          result[i][j] += a[i][k] * b[k][j];
        }
      }
    }
    return result;
  }

  /**
   * Forward pass
   */
  forward(input) {
    let output = [input];
    let current = input;

    for (let i = 0; i < this.layers.length; i++) {
      const layer = this.layers[i];
      const weights = layer.weights;
      const biases = layer.biases;

      // Matrix multiplication
      let z = [];
      for (let j = 0; j < weights[0].length; j++) {
        let sum = biases[j];
        for (let k = 0; k < current.length; k++) {
          sum += current[k] * weights[k][j];
        }
        z.push(sum);
      }

      // Activation
      let activated;
      if (layer.activation === 'relu') {
        activated = z.map((x) => this.relu(x));
      } else if (layer.activation === 'softmax') {
        activated = this.softmax(z);
      }

      output.push(activated);
      current = activated;
    }

    return { output: current, cache: output };
  }

  /**
   * Train on batch
   */
  train(inputs, targets, epochs = 100) {
    for (let epoch = 0; epoch < epochs; epoch++) {
      let totalLoss = 0;

      for (let i = 0; i < inputs.length; i++) {
        const input = inputs[i];
        const target = targets[i];
        const { output } = this.forward(input);

        // Calculate loss (cross-entropy)
        let loss = 0;
        for (let j = 0; j < output.length; j++) {
          loss -= target[j] * Math.log(Math.max(output[j], 1e-7));
        }
        totalLoss += loss;
      }

      if (epoch % 10 === 0) {
        console.log(`Epoch ${epoch}, Loss: ${(totalLoss / inputs.length).toFixed(4)}`);
      }
    }
  }

  /**
   * Predict
   */
  predict(input) {
    const { output } = this.forward(input);
    const maxIndex = output.indexOf(Math.max(...output));
    return { prediction: maxIndex, confidence: output[maxIndex] };
  }

  /**
   * Export model weights
   */
  toJSON() {
    return {
      inputSize: this.inputSize,
      hiddenSizes: this.hiddenSizes,
      outputSize: this.outputSize,
      learningRate: this.learningRate,
      layers: this.layers,
    };
  }

  /**
   * Import model weights
   */
  static fromJSON(data) {
    const nn = new NeuralNetwork(
      data.inputSize,
      data.hiddenSizes,
      data.outputSize,
      data.learningRate
    );
    nn.layers = data.layers;
    return nn;
  }
}

module.exports = NeuralNetwork;
