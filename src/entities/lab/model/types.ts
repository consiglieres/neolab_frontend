export interface Lab {
  name: string;
  description: string;
  vms: string[];
}

export interface LabCreateRequest {
  name: string;
  poolId: string;
  description: string;
  permissions: {
    userRoles: string[];
    watcherRoles: string[];
  };
  templates: Array<{
    id: number;
    nets: Array<{
      parameters: Record<string, string>;
      mustBeChanged: boolean;
    }>;
  }>;
}

export interface LabConfigCheck {
  name: string;
  description: string;
  output: unknown;
  goss: unknown;
}

export type LabConfigCheckRequest = Record<string, LabConfigCheck[]>;
