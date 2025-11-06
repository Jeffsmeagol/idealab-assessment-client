export interface Task {
  id: number;
  title: string;
  completed: boolean;
}

export interface ApiErrorBody {
  error: string;
}

const BASE_URL: string = (import.meta.env.VITE_BACKEND_URL as string) ?? '';

function buildUrl(path: string): string {
  return `${BASE_URL}${path}`;
}

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    let message = `Request failed with status ${res.status}`;
    try {
      const data: ApiErrorBody = (await res.json()) as ApiErrorBody;
      if (data?.error) message = data.error;
    } catch {
      // ignore JSON parse errors; use default message
    }
    throw new Error(message);
  }
  return (await res.json()) as T;
}

export async function getTasks(): Promise<Task[]> {
  const res = await fetch(buildUrl('/tasks'), {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });
  return handleResponse<Task[]>(res);
}

export interface CreateTaskInput {
  title: string;
  completed?: boolean;
}

export async function createTask(input: CreateTaskInput): Promise<Task> {
  const body = JSON.stringify({
    title: input.title,
    completed: input.completed ?? false,
  });
  const res = await fetch(buildUrl('/tasks'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body,
  });
  return handleResponse<Task>(res);
}

export interface UpdateTaskInput {
  id: number;
  title?: string;
  completed?: boolean;
}

export async function updateTask(input: UpdateTaskInput): Promise<Task> {
  const body = JSON.stringify({
    ...(input.title !== undefined ? { title: input.title } : {}),
    ...(input.completed !== undefined ? { completed: input.completed } : {}),
  });
  const res = await fetch(buildUrl(`/tasks/${input.id}`), {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body,
  });
  return handleResponse<Task>(res);
}

export async function deleteTask(id: number): Promise<void> {
  const res = await fetch(buildUrl(`/tasks/${id}`), {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
  });
  if (!res.ok) {
    let message = `Request failed with status ${res.status}`;
    try {
      const data: ApiErrorBody = (await res.json()) as ApiErrorBody;
      if (data?.error) message = data.error;
    } catch {
      // ignore
    }
    throw new Error(message);
  }
}

export async function toggleTaskCompleted(id: number): Promise<Task> {
  const res = await fetch(buildUrl(`/tasks/${id}/completed`), {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
  });
  return handleResponse<Task>(res);
}