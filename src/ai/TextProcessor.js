/**
 * Text Processing Module
 * Handles tokenization, vectorization, and text normalization
 */

class TextProcessor {
  constructor() {
    this.vocabulary = new Map();
    this.wordIndex = 0;
    this.maxVocabSize = 10000;
    this.sequenceLength = 20;
  }

  /**
   * Normalize text
   */
  normalize(text) {
    return text
      .toLowerCase()
      .replace(/[^a-zа-яё0-9\s]/g, '')
      .trim();
  }

  /**
   * Tokenize text into words
   */
  tokenize(text) {
    const normalized = this.normalize(text);
    return normalized.split(/\s+/).filter((word) => word.length > 0);
  }

  /**
   * Build vocabulary from texts
   */
  buildVocabulary(texts) {
    const wordFreq = new Map();

    texts.forEach((text) => {
      const tokens = this.tokenize(text);
      tokens.forEach((token) => {
        wordFreq.set(token, (wordFreq.get(token) || 0) + 1);
      });
    });

    // Sort by frequency
    const sorted = [...wordFreq.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, this.maxVocabSize);

    sorted.forEach(([word, _]) => {
      this.vocabulary.set(word, this.wordIndex++);
    });

    console.log(`Vocabulary built: ${this.vocabulary.size} words`);
  }

  /**
   * Convert text to vector
   */
  textToVector(text) {
    const tokens = this.tokenize(text);
    const vector = new Array(this.vocabulary.size).fill(0);

    tokens.forEach((token) => {
      if (this.vocabulary.has(token)) {
        const index = this.vocabulary.get(token);
        vector[index]++;
      }
    });

    // Normalize
    const sum = vector.reduce((a, b) => a + b, 0);
    return sum > 0 ? vector.map((x) => x / sum) : vector;
  }

  /**
   * Convert text to one-hot encoded sequence
   */
  textToSequence(text) {
    const tokens = this.tokenize(text).slice(0, this.sequenceLength);
    const sequence = [];

    for (let i = 0; i < this.sequenceLength; i++) {
      if (i < tokens.length) {
        const wordIndex = this.vocabulary.get(tokens[i]) || 0;
        sequence.push(wordIndex);
      } else {
        sequence.push(0);
      }
    }

    return sequence;
  }

  /**
   * Get vocabulary size
   */
  getVocabSize() {
    return this.vocabulary.size;
  }

  /**
   * Export processor state
   */
  toJSON() {
    return {
      vocabulary: Array.from(this.vocabulary.entries()),
      wordIndex: this.wordIndex,
      maxVocabSize: this.maxVocabSize,
      sequenceLength: this.sequenceLength,
    };
  }

  /**
   * Import processor state
   */
  static fromJSON(data) {
    const processor = new TextProcessor();
    processor.vocabulary = new Map(data.vocabulary);
    processor.wordIndex = data.wordIndex;
    processor.maxVocabSize = data.maxVocabSize;
    processor.sequenceLength = data.sequenceLength;
    return processor;
  }
}

module.exports = TextProcessor;
