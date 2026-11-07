import type { IUser } from "../entities/interfaces/user.interface";
import type { Teacher } from "../entities/teacher";

export const mockStudents: IUser[] = [
  {
    id: 1,
    login: "ivanov",
    fullName: "Иванов Иван Иванович",
    role: "student",
    universityGroup: "ИВТ-21",
    proxmoxToken: "mock-proxmox-token-ivanov",
    teamName: "Frontend Alpha",
  },
  {
    id: 2,
    login: "petrova",
    fullName: "Петрова Анна Сергеевна",
    role: "student",
    universityGroup: "ИВТ-21",
    proxmoxToken: "mock-proxmox-token-petrova",
    teamName: "Frontend Alpha",
  },
  {
    id: 3,
    login: "smirnov",
    fullName: "Смирнов Дмитрий Алексеевич",
    role: "student",
    universityGroup: "ПИ-22",
    proxmoxToken: "mock-proxmox-token-smirnov",
    teamName: "Backend Beta",
  },
  {
    id: 4,
    login: "kuznetsova",
    fullName: "Кузнецова Мария Павловна",
    role: "student",
    universityGroup: "ПИ-22",
    proxmoxToken: "mock-proxmox-token-kuznetsova",
    teamName: "Backend Beta",
  },
  {
    id: 5,
    login: "sokolov",
    fullName: "Соколов Артём Викторович",
    role: "student",
    universityGroup: "ИВТ-23",
    proxmoxToken: "mock-proxmox-token-sokolov",
    teamName: "DevOps Gamma",
  },
];

export const mockAdministrator: IUser = {
  id: 100,
  login: "admin",
  fullName: "Администратор системы",
  role: "admin",
  universityGroup: "",
  proxmoxToken: "mock-proxmox-token-admin",
  teamName: "",
};

export const mockTeachers: Teacher[] = [
  { id: "teacher-1", name: "Александр Сергеевич Иванов" },
  { id: "teacher-2", name: "Мария Викторовна Петрова" },
  { id: "teacher-3", name: "Дмитрий Андреевич Смирнов" },
];