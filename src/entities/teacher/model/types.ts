export interface Teacher {
  teacherId: string;
  fullName: string;
  login?: string;
  groupsCount?: number;
}

export interface CreatedTeacher extends Teacher {
  login: string;
  password: string;
}
