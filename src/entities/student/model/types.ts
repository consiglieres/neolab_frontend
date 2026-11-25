export interface Student {
  studentId: string;
  fullName: string;
  universityGroup: string;
}

export interface StudentLabRecord {
  name: string;
  group: string;
  student: Student;
  status: string;
  score: number;
  checkedAt: string | null;
}

export interface StudentLabFilters {
  group?: string;
  labName?: string;
  student?: string;
}

export interface StudentLabCheckResult {
  labName: string;
  standName: string;
  score: number;
  report: unknown;
  error: string | null;
}
