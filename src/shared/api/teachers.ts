import type { Teacher } from "../../entities/teacher";

export async function getTeachers(signal?: AbortSignal): Promise<Teacher[]> {
  const response = await fetch("/api/teachers", { signal });

  if (!response.ok) {
    throw new Error(`Не удалось загрузить преподавателей: ${response.status}`);
  }

  return response.json() as Promise<Teacher[]>;
}
