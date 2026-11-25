export interface PoolNetwork {
  parameters: Record<string, string>;
}

export interface PoolVm {
  id: number;
  node: string;
  isTemplate: boolean;
  nets: PoolNetwork[];
}

export interface Pool {
  poolId: string;
  vms: PoolVm[];
}
