import 'dotenv/config';
import express, { Request, Response } from 'express';
import cors from 'cors';
import { generateRecipes } from './gemini';

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT ?? '4000';

app.get('/health', (_req, res) => res.json({ ok: true }));

app.post('/api/recipes', async (req: Request, res: Response) => {
  const { query = '', count = 5 } = req.body ?? {};
  console.log('[Server] Received query:', query);

  try {
    const data = await generateRecipes(String(query), Number(count) || 5);
    console.log('[Server] returning', data.recipes?.length ?? 0, 'recipes');
    return res.json(data);
  } catch (e: any) {
    console.error('[Server] fatal error:', e?.message || e);
    return res.status(200).json({ recipes: [] });
  }
});

app.listen(Number(PORT), () => {
  console.log(`Server running on http://localhost:${PORT}`);
});