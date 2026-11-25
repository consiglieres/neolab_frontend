import { apiRequest } from "../../../shared/api/client";
import type { Operation } from "../model/types";

export const deployLab = (groupId: string, labName: string): Promise<Operation> =>
  apiRequest(`/groups/${encodeURIComponent(groupId)}/labs/deploy`, {
    method: "POST",
    body: JSON.stringify({ labName }),
  });

export const getOperation = (operationId: string): Promise<Operation> =>
  apiRequest(`/operations/${encodeURIComponent(operationId)}`);
