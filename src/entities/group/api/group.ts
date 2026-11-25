import { apiRequest } from "../../../shared/api/client";
import type {
  CreateGroupRequest,
  CreateGroupResponse,
  StudyGroup,
  StudyGroupDetails,
} from "../model/types";

export const getGroups = (): Promise<StudyGroup[]> => apiRequest("/groups");

export const getGroup = (name: string): Promise<StudyGroupDetails> =>
  apiRequest(`/groups/${encodeURIComponent(name)}`);

export const createGroup = (data: CreateGroupRequest): Promise<CreateGroupResponse> =>
  apiRequest("/groups", {
    method: "POST",
    body: JSON.stringify(data),
  });
