/**
 * DummyJSON Todos — a public, no-auth API of sample todos.
 * Used as a "Task Ideas" source: when you don't know what to do,
 * pull a real-world suggestion and add it to your list.
 *
 * Docs: https://dummyjson.com/docs/todos
 */

export type Suggestion = {
  id: number;
  todo: string;
  completed: boolean;
};

type TodosResponse = {
  todos: Suggestion[];
  total: number;
  skip: number;
  limit: number;
};

const BASE = 'https://dummyjson.com';

export async function fetchSuggestions(limit = 20, signal?: AbortSignal): Promise<Suggestion[]> {
  const res = await fetch(`${BASE}/todos?limit=${limit}`, { signal });
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  const data = (await res.json()) as TodosResponse;
  return data.todos ?? [];
}

export async function fetchRandomSuggestion(signal?: AbortSignal): Promise<Suggestion> {
  const res = await fetch(`${BASE}/todos/random`, { signal });
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  return (await res.json()) as Suggestion;
}
