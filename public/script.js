/**
 * Frontend Chat Application
 */

const chatMessages = document.getElementById('chatMessages');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');
const clearBtn = document.getElementById('clearBtn');
const msgCountEl = document.getElementById('msgCount');
const confidenceEl = document.getElementById('confidence');

let messageCount = 0;

/**
 * Send message to AI
 */
async function sendMessage() {
  const message = userInput.value.trim();
  if (!message) return;

  // Add user message to chat
  addMessageToChat(message, 'user');
  userInput.value = '';
  messageCount++;

  try {
    // Send to API
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ message: message }),
    });

    if (!response.ok) throw new Error('API Error');
    const data = await response.json();

    // Add AI response to chat
    addMessageToChat(data.aiResponse, 'ai');
    updateStats(data.confidence);
  } catch (error) {
    console.error('Error:', error);
    addMessageToChat('Sorry, something went wrong. Please try again.', 'ai');
  }
}

/**
 * Add message to chat UI
 */
function addMessageToChat(text, sender) {
  const messageDiv = document.createElement('div');
  messageDiv.class = 'message';
  messageDiv.classList.add(sender === 'user' ? 'user-message' : 'ai-message');

  const contentDiv = document.createElement('div');
  contentDiv.className = 'message-content';
  contentDiv.textContent = text;

  messageDiv.appendChild(contentDiv);
  chatMessages.appendChild(messageDiv);

  // Scroll to bottom
  setTimeout(() => {
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }, 0);
}

/**
 * Update stats
 */
function updateStats(confidence) {
  msgCountEl.textContent = messageCount;
  confidenceEl.textContent = typeof confidence === 'string' ? confidence : confidence.toFixed(2);
}

/**
 * Clear conversation
 */
async function clearConversation() {
  if (!confirm('Clear all messages?')) return;

  try {
    const response = await fetch('/api/clear', {
      method: 'POST',
    });

    if (response.ok) {
      chatMessages.innerHTML = '';
      messageCount = 0;
      msgCountEl.textContent = '0';
      confidenceEl.textContent = '-';
      addMessageToChat('Conversation cleared! How can I help you?', 'ai');
    }
  } catch (error) {
    console.error('Error:', error);
  }
}

// Event listeners
sendBtn.addEventListener('click', sendMessage);
userInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') sendMessage();
});
clearBtn.addEventListener('click', clearConversation);

// Focus on input
userInput.focus();
