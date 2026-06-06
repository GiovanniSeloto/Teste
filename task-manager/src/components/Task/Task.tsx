import { useCallback, useEffect, useMemo, useState } from 'react';
import { userTask } from '../../api/Task';
import type { TaskData } from '../../api/Task';
import './Task.css';

interface TaskProps {
    refreshKey?: number;
    selectedTeamId?: number;
}

type TaskGroup = {
    className: string;
    emptyText: string;
    label: string;
    tasks: TaskData[];
};

function normalizeStatus(status?: string) {
    return (status || 'pendente')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase();
}

function getTaskList(data: unknown): TaskData[] {
    if (Array.isArray(data)) {
        return data as TaskData[];
    }

    if (typeof data === 'object' && data !== null && 'content' in data) {
        const content = (data as { content?: unknown }).content;
        return Array.isArray(content) ? content as TaskData[] : [];
    }

    return [];
}

export function Task({ refreshKey = 0, selectedTeamId }: TaskProps){
    const [tasks, setTasks] = useState<TaskData[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const hasSelectedTeam = selectedTeamId !== undefined;

    const requestTasks = useCallback(async () => {
        if (!hasSelectedTeam) {
            return [];
        }

        const response = await userTask.getAll(selectedTeamId);
        return getTaskList(response.data);
    }, [hasSelectedTeam, selectedTeamId]);

    const fetchTasks = useCallback(async () => {
        if (!hasSelectedTeam) {
            setTasks([]);
            setLoading(false);
            setError('');
            return;
        }

        setLoading(true);
        setError('');

        try {
            setTasks(await requestTasks());
        } catch {
            setError('Falha ao carregar tarefas do servidor.');
        } finally {
            setLoading(false);
        }
    }, [hasSelectedTeam, requestTasks]);

    useEffect(() => {
        let isActive = true;

        async function loadTasks() {
            try {
                const nextTasks = await requestTasks();

                if (!isActive) {
                    return;
                }

                setTasks(nextTasks);
                setError('');
            } catch {
                if (isActive) {
                    setError('Falha ao carregar tarefas do servidor.');
                }
            } finally {
                if (isActive) {
                    setLoading(false);
                }
            }
        }

        loadTasks();

        return () => {
            isActive = false;
        };
    }, [requestTasks, refreshKey]);

    const groups = useMemo<TaskGroup[]>(() => {
        const pending = tasks.filter((task) => {
            const status = normalizeStatus(task.status);
            return status.includes('pendente') || status.includes('pending');
        });

        const overdue = tasks.filter((task) => {
            const status = normalizeStatus(task.status);
            return status.includes('atrasada') || status.includes('overdue');
        });

        const completed = tasks.filter((task) => {
            const status = normalizeStatus(task.status);
            return status.includes('concluida') || status.includes('completed');
        });

        return [
            {
                className: 'Pending',
                emptyText: 'Nenhuma tarefa pendente.',
                label: 'Pendentes',
                tasks: pending,
            },
            {
                className: 'Overdue',
                emptyText: 'Nenhuma tarefa atrasada.',
                label: 'Atrasadas',
                tasks: overdue,
            },
            {
                className: 'Completed',
                emptyText: 'Nenhuma tarefa concluida.',
                label: 'Concluidas',
                tasks: completed,
            },
        ];
    }, [tasks]);

    return(
        <div className="Task">
            <div className="TaskHeader">
                <h1>Tarefas</h1>
                <button className="ReloadTasks" type="button" onClick={fetchTasks} disabled={loading || !hasSelectedTeam}>
                    Atualizar
                </button>
            </div>

            {error && <p className="TaskError">{error}</p>}
            {!hasSelectedTeam && <p className="TaskFeedback">Selecione uma equipe para carregar as tarefas.</p>}
            {loading && <p className="TaskFeedback">Carregando tarefas...</p>}

            <div className="LisTask">
                {groups.map((group) => (
                    <div className={group.className} key={group.className}>
                        <div className="TaskColumnHeader">
                            <h2>{group.label}</h2>
                            <span className="TaskCount">{group.tasks.length}</span>
                        </div>

                        <div className="TaskItems">
                            {group.tasks.length === 0 ? (
                                <p className="TaskEmpty">{group.emptyText}</p>
                            ) : (
                                group.tasks.map((task, index) => (
                                    <article className="TaskItem" key={task.id ?? task.id_task ?? `${task.name}-${index}`}>
                                        <strong>{task.name}</strong>
                                        <p>{task.description}</p>
                                    </article>
                                ))
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
