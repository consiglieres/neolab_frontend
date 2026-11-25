import { apiRequest } from "../../../shared/api/client";
import type { Pool } from "../model/types";

export const getPools = (): Promise<string[]> => apiRequest("/pools");

export const getPool = (poolId: string): Promise<Pool> =>
  apiRequest(`/pools/${encodeURIComponent(poolId)}`);
