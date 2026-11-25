import { apiRequest } from "../../../shared/api/client";
import type {
  Lab,
  LabConfigCheckRequest,
  LabCreateRequest,
} from "../model/types";

export const getLabs = (): Promise<Lab[]> => apiRequest("/labs");

export const createLab = (data: LabCreateRequest): Promise<void> =>
  apiRequest("/labs", {
    method: "POST",
    body: JSON.stringify(data),
  });

export const checkLabConfig = (
  labName: string,
  vms: LabConfigCheckRequest,
): Promise<void> =>
  apiRequest(`/labs/${encodeURIComponent(labName)}/check-config`, {
    method: "POST",
    body: JSON.stringify({ vms }),
  });
