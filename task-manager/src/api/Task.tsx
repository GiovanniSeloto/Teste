import Client from "./Cliente";

export interface TaskData {
    id?: number | string;
    id_task?: number | string;
    name: string;
    description: string;
    status?: string;
    startDate?: string;
    endDate?: string;
    teamId?: number;
    userId?: number;
}

export const userTask = {
    getAll: (teamId?: number) => Client.get<TaskData[]>("/v1/task", {
        params: teamId !== undefined ? { teamId } : undefined,
    }),
    create: (data: TaskData) => Client.post<void>("/v1/task", data),
}
