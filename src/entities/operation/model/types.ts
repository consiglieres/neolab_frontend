export interface Operation {
  operationId: string;
  kind: string;
  status: string;
  succeeded?: string[];
  failed?: Array<{ subject: string; reason: string }>;
}
