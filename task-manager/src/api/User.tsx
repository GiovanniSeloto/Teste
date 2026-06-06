import Client from "./Cliente";

export interface UserData {
    id_user: number;
    userName: string;
    userEmail: string;
    active: boolean;
}

export const userApi = {
    getAll: () => Client.get<UserData[]>("/v1/user"),
}
