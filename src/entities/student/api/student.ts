import { apiRequest } from "../../../shared/api/client";
import type {
  StudentLabCheckResult,
  StudentLabFilters,
  StudentLabRecord,
} from "../model/types";

export const getStudentLabs = (
  filters: StudentLabFilters = {},
): Promise<StudentLabRecord[]> => {
  const params = new URLSearchParams();
  if (filters.group) params.set("Group", filters.group);
  if (filters.labName) params.set("LabName", filters.labName);
  if (filters.student) params.set("Student", filters.student);
  const query = params.toString();
  return apiRequest(`/student-labs${query ? `?${query}` : ""}`);
};

export const checkStudentLabs = (
  login: string,
  password: string,
): Promise<StudentLabCheckResult[]> =>
  apiRequest("/student-labs/check", {
    method: "POST",
    body: JSON.stringify({ login, password }),
  });
