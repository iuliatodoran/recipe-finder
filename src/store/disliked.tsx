import React, { createContext, useContext, useMemo, useReducer } from 'react';

type State = { ids: Set<string> };

type Api = {
  ids: Set<string>;
  add: (id: string) => void;
  addMany: (ids: string[]) => void;
  clear: () => void;
  has: (id: string) => boolean;
};

type Action =
  | { type: 'ADD'; payload: string }
  | { type: 'ADD_MANY'; payload: string[] }
  | { type: 'CLEAR' };

const initial: State = { ids: new Set<string>() };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'ADD': {
      const next = new Set(state.ids);
      next.add(action.payload);
      return { ids: next };
    }
    case 'ADD_MANY': {
      const next = new Set(state.ids);
      action.payload.forEach((x) => next.add(x));
      return { ids: next };
    }
    case 'CLEAR':
      return initial;
    default:
      return state;
  }
}

const DislikedCtx = createContext<Api | null>(null);

export function DislikedProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initial);

  const api: Api = useMemo(
    () => ({
      ids: state.ids,
      add: (id) => dispatch({ type: 'ADD', payload: id }),
      addMany: (ids) => dispatch({ type: 'ADD_MANY', payload: ids }),
      clear: () => dispatch({ type: 'CLEAR' }),
      has: (id) => state.ids.has(id),
    }),
    [state.ids]
  );

  return <DislikedCtx.Provider value={api}>{children}</DislikedCtx.Provider>;
}

export function useDisliked(): Api {
  const ctx = useContext(DislikedCtx);
  if (!ctx) throw new Error('useDisliked must be used inside <DislikedProvider>');
  return ctx;
}