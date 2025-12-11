import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

export const summarizeWithLLM = async (content) => {
  const response = await client.chat.completions.create({
    model: "gpt-3.5-turbo",
    messages: [
      { role: "system", content: "You are a helpful summarizer." },
      { role: "user", content: `Summarize the following article:\n\n${content}` }
    ],
    temperature: 0.5,
    max_tokens: 300
  });

  return response.choices[0].message.content;
};
