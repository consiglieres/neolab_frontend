import { apiRequest } from "../../../shared/api/client";
import type { CreatedTeacher, Teacher } from "../model/types";

export const getTeachers = (): Promise<Teacher[]> => apiRequest("/teachers");

export const createTeacher = (fullName: string): Promise<CreatedTeacher> =>
  apiRequest("/teachers", {
    method: "POST",
    body: JSON.stringify({ fullName }),
  });
