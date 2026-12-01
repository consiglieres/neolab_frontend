export interface Teacher {
  teacherId: string;
  fullName: string;
  groupsCount?: number;
}

export interface CreatedTeacher extends Teacher {
  login: string;
  password: string;
}
