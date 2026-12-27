import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { GoogleGenerativeAI } from '@google/generative-ai';

const app = express();
app.use(cors());
app.use(express.json({ limit: '24kb' }));
app.get('/api/health', (_req, res) => res.json({ ok: true, aiConfigured: Boolean(process.env.GEMINI_API_KEY) }));
app.post('/api/assistant', async (req, res) => {
  const message = String(req.body?.message || '').trim();
  if (!message || message.length > 1200) return res.status(400).json({ error: 'Enter a message up to 1,200 characters.' });
  if (!process.env.GEMINI_API_KEY) return res.status(503).json({ error: 'AI is unavailable until GEMINI_API_KEY is configured.' });
  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash', systemInstruction: 'You are SmartRoute Guardian, a cautious travel companion. Give practical, concise travel guidance. Never claim to contact emergency services or guarantee safety. For immediate danger, tell the user to call their local emergency number. State uncertainty and do not invent live traffic, weather, facilities, or location information.' });
    const result = await model.generateContent(message);
    res.json({ answer: result.response.text() });
  } catch (error) { console.error('Gemini request failed:', error.message); res.status(502).json({ error: 'The AI assistant could not respond right now.' }); }
});
const port = Number(process.env.PORT || 4000);
app.listen(port, () => console.log(`SmartRoute API listening on ${port}`));
