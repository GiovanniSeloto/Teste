import Client from "./Cliente";

export interface UserData {
    id_user: number;
    userName: string;
    userEmail: string;
    userPassword?: string;
    active: boolean;
}

export const userApi = {
    getAll: () => Client.get<UserData[]>("/v1/user"),
    create: (data: Omit<UserData, "id_user">) => Client.post<void>("/v1/user", data),
}
