import Client from "./Cliente";

export interface TaskData {
    id?: number | string;
    name: string;
    description: string;
    status?: string;
}

export const userTask = {
    getAll: () => Client.get<TaskData[]>("/v1/task"),
    create: (data: TaskData) => Client.post<TaskData>("/v1/task", data),
}
