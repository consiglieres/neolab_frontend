import { apiRequest, setAccessToken } from "../../../shared/api/client";
import type { AuthResponse } from "../model/types";

export async function login(username: string, password: string): Promise<AuthResponse> {
  const result = await apiRequest<AuthResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ username, password }),
  });
  setAccessToken(result.token);
  return result;
}
