import axios from 'axios';

/**
 * Sends conversation messages to OpenAI chat completions API and returns the assistant's reply text.
 * @param {Array} messages - Full conversation messages array (objects with role and content)
 * @returns {Promise<string>} - The assistant's response message content
 */
export async function askAI(messages) {
  const apiKey = import.meta.env.VITE_OPENAI_KEY;
  const url = 'https://api.openai.com/v1/chat/completions';

  try {
    const response = await axios.post(
      url,
      {
        model: "gpt-4o-mini",
        messages: messages
      },
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        }
      }
    );

    const aiMessage = response?.data?.choices?.[0]?.message?.content;
    return aiMessage || "Sorry, I couldn't generate a response.";
  } catch (error) {
    // Optional: Log error for debugging
    // console.error("askAI error:", error);
    return "Sorry, I ran into a problem accessing the AI service.";
  }
}