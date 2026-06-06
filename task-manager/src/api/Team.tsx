import Client from "./Cliente";

export interface TeamData {
    id_team: number;
    name: string;
    description?: string;
}

export const teamApi = {
    getAll: () => Client.get<TeamData[]>("/v1/team"),
}
