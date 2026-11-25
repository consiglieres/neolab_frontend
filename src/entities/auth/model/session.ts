import { getAccessToken, setAccessToken } from "../../../shared/api/client";

export const isAuthenticated = (): boolean => Boolean(getAccessToken());

export const clearSession = (): void => {
  setAccessToken(null);
};
