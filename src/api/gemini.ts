export type Recipe = {
  id: string;
  title: string;
  description: string;
  image: string;
  cookTimeMinutes: number;
  prepTimeMinutes: number;
  servings: number;
  ingredients: string[];
  steps: string[];
  tags: string[];
};

const BASE =
  (process.env.EXPO_PUBLIC_API_URL || '').replace(/\/+$/, '') || 'http://localhost:4000';

function normalizeRecipe(raw: any, idx: number): Recipe {
  const id =
    String(raw?.id || '').trim() ||
    `r-${idx}-${Math.random().toString(36).slice(2, 7)}`;

  return {
    id,
    title: String(raw?.title || 'Recipe'),
    description: String(raw?.description || ''),
    image: String(raw?.image || ''),
    cookTimeMinutes: Number.isFinite(+raw?.cookTimeMinutes) ? +raw.cookTimeMinutes : 0,
    prepTimeMinutes: Number.isFinite(+raw?.prepTimeMinutes) ? +raw.prepTimeMinutes : 0,
    servings: Number.isFinite(+raw?.servings) ? +raw.servings : 0,
    ingredients: Array.isArray(raw?.ingredients) ? raw.ingredients.map(String) : [],
    steps: Array.isArray(raw?.steps) ? raw.steps.map(String) : [],
    tags: Array.isArray(raw?.tags) ? raw.tags.map(String) : [],
  };
}

export async function generateRecipes(query: string): Promise<Recipe[]> {
  const q = String(query || '').trim();
  if (!q) return [];

  const controller = new AbortController();
  const t = setTimeout(() => controller.abort(), 30_000);

  try {
    console.log('[Gemini] sending query to backend:', q);

    const res = await fetch(`${BASE}/api/recipes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: q }),
      signal: controller.signal,
    });

    if (!res.ok) {
      let msg = '';
      try {
        const body = await res.json();
        msg = body?.error || body?.message || '';
      } catch {
        try {
          msg = await res.text();
        } catch {}
      }
      throw new Error(msg || `Backend error ${res.status}`);
    }

    const data = await res.json();
    const list: any[] = Array.isArray(data?.recipes) ? data.recipes : [];

    const normalized = list.map((r, i) => normalizeRecipe(r, i));
    console.log('[Gemini] received', normalized.length, 'recipes');
    return normalized;
  } catch (err: any) {
    const msg =
      err?.name === 'AbortError'
        ? 'The request took too long. Please try again.'
        : String(err?.message || err) || 'Request failed';
    console.error('[Gemini] Fetch failed:', msg);
    throw new Error(msg);
  } finally {
    clearTimeout(t);
  }
}