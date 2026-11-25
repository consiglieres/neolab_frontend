export interface GroupStudent {
  studentId: string;
  fullName: string;
  universityGroup: string;
}

export interface GroupTeacher {
  teacherId: string;
  fullName: string;
}

export interface StudyGroup {
  name: string;
  teachers: GroupTeacher[];
  studentsCount?: number;
}

export interface StudyGroupDetails extends StudyGroup {
  students: GroupStudent[];
}

export interface CreateGroupRequest {
  groupName: string;
  teacherLogin: string;
  students: Array<Pick<GroupStudent, "fullName" | "universityGroup">>;
}

export interface CreateGroupResponse {
  group: string;
  teacher: string;
  created: Array<{
    fullName: string;
    universityGroup: string;
    login: string;
    password: string;
  }>;
  failed: Array<{ fullName: string; reason: string }>;
}
