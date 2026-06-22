import AsyncStorage from '@react-native-async-storage/async-storage';
import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useRef,
    useState,
    type ReactNode,
} from 'react';

import type { Task, TaskStatus } from './types';

const STORAGE_KEY = '@task-app/tasks/v1';

type TasksContextValue = {
  tasks: Task[];
  loaded: boolean;
  addTask: (input: { title: string; description: string }) => Task;
  updateTask: (id: string, patch: Partial<Pick<Task, 'title' | 'description' | 'status'>>) => void;
  toggleStatus: (id: string) => void;
  deleteTask: (id: string) => void;
  getTask: (id: string) => Task | undefined;
};

const TasksContext = createContext<TasksContextValue | null>(null);

function generateId(): string {
  // RN-friendly id: timestamp + short random suffix.
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function sortByCreatedDesc(list: Task[]): Task[] {
  return [...list].sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export function TasksProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loaded, setLoaded] = useState(false);
  const hydrated = useRef(false);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Task[];
          if (Array.isArray(parsed)) setTasks(sortByCreatedDesc(parsed));
        }
      } catch {
        // ignore corrupt storage; start fresh
      } finally {
        hydrated.current = true;
        setLoaded(true);
      }
    })();
  }, []);

  useEffect(() => {
    if (!hydrated.current) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)).catch(() => {});
  }, [tasks]);

  const addTask = useCallback<TasksContextValue['addTask']>(({ title, description }) => {
    const task: Task = {
      id: generateId(),
      title: title.trim(),
      description: description.trim(),
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    setTasks((prev) => sortByCreatedDesc([task, ...prev]));
    return task;
  }, []);

  const updateTask = useCallback<TasksContextValue['updateTask']>((id, patch) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id
          ? {
              ...t,
              ...patch,
              title: patch.title !== undefined ? patch.title.trim() : t.title,
              description: patch.description !== undefined ? patch.description.trim() : t.description,
            }
          : t,
      ),
    );
  }, []);

  const toggleStatus = useCallback<TasksContextValue['toggleStatus']>((id) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, status: t.status === 'completed' ? ('pending' as TaskStatus) : ('completed' as TaskStatus) }
          : t,
      ),
    );
  }, []);

  const deleteTask = useCallback<TasksContextValue['deleteTask']>((id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const getTask = useCallback<TasksContextValue['getTask']>(
    (id) => tasks.find((t) => t.id === id),
    [tasks],
  );

  const value = useMemo<TasksContextValue>(
    () => ({ tasks, loaded, addTask, updateTask, toggleStatus, deleteTask, getTask }),
    [tasks, loaded, addTask, updateTask, toggleStatus, deleteTask, getTask],
  );

  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>;
}

export function useTasks(): TasksContextValue {
  const ctx = useContext(TasksContext);
  if (!ctx) throw new Error('useTasks must be used within a TasksProvider');
  return ctx;
}
