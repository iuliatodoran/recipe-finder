import React, { createContext, useContext, useMemo, useReducer } from 'react';
import type { Recipe } from '../types';

type State = {
  items: Record<string, Recipe>;
};

type Api = {
  items: Record<string, Recipe>;
  isFavorite: (id: string) => boolean;
  toggle: (r: Recipe) => void;
  add: (r: Recipe) => void;
  remove: (id: string) => void;
  clear: () => void;
};

type Action =
  | { type: 'ADD'; payload: Recipe }
  | { type: 'REMOVE'; payload: string }
  | { type: 'CLEAR' }
  | { type: 'TOGGLE'; payload: Recipe };

const initial: State = { items: {} };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'ADD': {
      const r = action.payload;
      return { items: { ...state.items, [r.id]: r } };
    }
    case 'REMOVE': {
      const { [action.payload]: _, ...rest } = state.items;
      return { items: rest };
    }
    case 'TOGGLE': {
      const r = action.payload;
      const exists = !!state.items[r.id];
      if (exists) {
        const { [r.id]: _, ...rest } = state.items;
        return { items: rest };
      }
      return { items: { ...state.items, [r.id]: r } };
    }
    case 'CLEAR':
      return initial;
    default:
      return state;
  }
}

const FavoritesCtx = createContext<Api | null>(null);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initial);

  const api: Api = useMemo(
    () => ({
      items: state.items,
      isFavorite: (id) => !!state.items[id],
      toggle: (r) => dispatch({ type: 'TOGGLE', payload: r }),
      add: (r) => dispatch({ type: 'ADD', payload: r }),
      remove: (id) => dispatch({ type: 'REMOVE', payload: id }),
      clear: () => dispatch({ type: 'CLEAR' }),
    }),
    [state.items]
  );

  return <FavoritesCtx.Provider value={api}>{children}</FavoritesCtx.Provider>;
}

export function useFavorites(): Api {
  const ctx = useContext(FavoritesCtx);
  if (!ctx) throw new Error('useFavorites must be used inside <FavoritesProvider>');
  return ctx;
}