import { GoogleGenerativeAI } from '@google/generative-ai';
import { z } from 'zod';

const GEMINI_KEY = process.env.GEMINI_API_KEY!;
const MODEL = process.env.MODEL ?? 'models/gemini-2.0-flash';

const genAI = new GoogleGenerativeAI(GEMINI_KEY);
const model = genAI.getGenerativeModel({ model: MODEL });

const RecipeSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  description: z.string().default(''),
  image: z.string().default(''),
  cookTimeMinutes: z.number().int().nonnegative().default(0),
  prepTimeMinutes: z.number().int().nonnegative().default(0),
  servings: z.number().int().nonnegative().default(0),
  ingredients: z.array(z.string()).default([]),
  steps: z.array(z.string()).default([]),
  tags: z.array(z.string()).default([]),
});
const ResponseSchema = z.object({ recipes: z.array(RecipeSchema) });

function mockRecipes(query: string, count = 5) {
  const base = (query || 'Recipe').trim() || 'Recipe';
  return {
    recipes: Array.from({ length: count }).map((_, i) => {
      const id = `${base.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${i + 1}`;
      return {
        id,
        title: `${base} #${i + 1}`,
        description: `A simple ${base.toLowerCase()} idea generated locally.`,
        image: '',
        cookTimeMinutes: 20 + (i * 5) % 30,
        prepTimeMinutes: 10 + (i * 3) % 15,
        servings: 2 + (i % 3),
        ingredients: ['Ingredient A', 'Ingredient B', 'Ingredient C'],
        steps: ['Do X', 'Do Y', 'Do Z'],
        tags: [base.toLowerCase()],
      };
    }),
  };
}

function buildPrompt(query: string, count = 5) {
  return `
You are an assistant that returns ONLY valid JSON (no markdown fences).

Return an object with this exact shape:
{
  "recipes": [
    {
      "id": "string",
      "title": "string",
      "description": "string",
      "image": "string (url) or empty",
      "cookTimeMinutes": number,
      "prepTimeMinutes": number,
      "servings": number,
      "ingredients": ["string", ...],
      "steps": ["string", ...],
      "tags": ["string", ...]
    }
  ]
}

Rules:
- Return exactly ${count} recipes.
- Use the user request: "${query}" to decide cuisine/flavor.
- Keep titles short and clear.
- Prefer reasonable integers for times/servings.
- If you don't know an image, leave "image": "" (empty string).
- Do NOT include any text outside the JSON.
`;
}

export async function generateRecipes(query: string, count = 5) {
  const prompt = buildPrompt(query, count);

  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const result = await model.generateContent({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.7,
          responseMimeType: 'application/json',
        },
      });

      const text = result.response.text();
      const parsed = JSON.parse(text);
      const data = ResponseSchema.parse(parsed);

      if (!data.recipes || data.recipes.length < count) {
        const need = count - (data.recipes?.length ?? 0);
        const extra = mockRecipes(query, need).recipes;
        return { recipes: [...(data.recipes ?? []), ...extra] };
      }
      return data;
    } catch (e: any) {
      const msg = String(e?.message || e);
      if (msg.includes('429') || msg.toLowerCase().includes('api key')) {
        console.warn('[Server] Gemini quota/key issue → fallback mock');
        return mockRecipes(query, count);
      }
      if (attempt === 2) {
        console.warn('[Server] parse failed twice → fallback mock');
        return mockRecipes(query, count);
      }
    }
  }
  return mockRecipes(query, count);
}