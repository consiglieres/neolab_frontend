export interface IUser {
    id: number | string,
    login: string,
    fullName: string,
    role: "student" | "admin",
    universityGroup: string,
    proxmoxToken: string,
    teamName: string
}

export interface IUserAuthorization {
    login: string,
    password: string
}