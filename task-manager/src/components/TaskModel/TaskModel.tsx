import "./TaskModel.css"
import { userTask } from "../../api/Task";
import { userApi } from "../../api/User";
import type { TaskData } from "../../api/Task";
import React, { useEffect, useMemo, useState } from "react";

interface TaskUser {
    id_user: number;
    userName: string;
    userEmail: string;
    active: boolean;
}

interface TaskModalProps{
    isOpen: boolean;
    selectedTeamId?: number;
    onClose: () => void;
    onTaskCreated?: (task: TaskData) => void
}

export function TaskModal({isOpen, selectedTeamId, onClose, onTaskCreated}: TaskModalProps){

    const [formData, setFormData] = useState({
        name: '',
        description: '',
        startDate: '',
        endDate: '',
        userId: '',
    });

    const [users, setUsers] = useState<TaskUser[]>([]);
    const [loadingUsers, setLoadingUsers] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!isOpen) {
            return;
        }

        let isActive = true;
        setLoadingUsers(true);

        async function loadUsers() {
            try {
                const response = await userApi.getAll();

                if (!isActive) {
                    return;
                }

                setUsers(response.data);
            } catch {
                if (isActive) {
                    setError('Falha ao carregar usuarios do servidor.');
                }
            } finally {
                if (isActive) {
                    setLoadingUsers(false);
                }
            }
        }

        loadUsers();

        return () => {
            isActive = false;
        };
    }, [isOpen]);

    const selectedUser = useMemo(() => {
        return users.find((user) => String(user.id_user) === formData.userId);
    }, [formData.userId, users]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        if (!formData.name.trim()) {
            setError('O titulo e obrigatorio');
            setLoading(false);
            return;
        }

        if (!formData.description.trim()) {
            setError('A descricao e obrigatoria');
            setLoading(false);
            return;
        }

        if (!formData.startDate) {
            setError('A data de inicio e obrigatoria');
            setLoading(false);
            return;
        }

        if (!formData.endDate) {
            setError('A data de entrega e obrigatoria');
            setLoading(false);
            return;
        }

        if (formData.endDate < formData.startDate) {
            setError('A data de entrega deve ser igual ou posterior a data de inicio');
            setLoading(false);
            return;
        }

        if (selectedTeamId === undefined) {
            setError('Selecione uma equipe antes de criar a tarefa');
            setLoading(false);
            return;
        }

        if (!formData.userId) {
            setError('Selecione o usuario gerente que criara a tarefa');
            setLoading(false);
            return;
        }

        if (!selectedUser?.active) {
            setError('Apenas usuario gerente pode criar tarefa');
            setLoading(false);
            return;
        }

        try {
            const taskToCreate: TaskData = {
                name: formData.name,
                description: formData.description,
                status: 'pendente',
                startDate: formData.startDate,
                endDate: formData.endDate,
                teamId: selectedTeamId,
                userId: Number(formData.userId),
            };

            await userTask.create(taskToCreate);

            if (onTaskCreated) {
                onTaskCreated(taskToCreate);
            }

            setFormData({
                name: '',
                description: '',
                startDate: '',
                endDate: '',
                userId: '',
            });

            onClose();

        } catch (err: any) {
            console.error('Erro ao criar tarefa:', err);
            if (err.response) {
                setError(err.response.data?.message || `Erro ${err.response.status}: ${err.response.statusText}`);
            } else if (err.request) {
                setError('Erro de conexao. Verifique se o servidor esta rodando.');
            } else {
                setError(err.message || 'Erro ao criar tarefa');
            }
        } finally {
            setLoading(false);
        }
    };

    if(!isOpen){
        return null;
    }

    return(
        <div className="modal-overlay" onClick={onClose}>
            <div className="Container" onClick={(e) => e.stopPropagation()}>
                <h1 className="titleModel">Adicionar Tarefa</h1>
                <form onSubmit={handleSubmit}>
                    {error && <p className="formError">{error}</p>}
                    <input
                        type="text"
                        name="name"
                        placeholder="Titulo da tarefa"
                        className="inputTex"
                        value={formData.name}
                        onChange={handleChange}
                        disabled={loading}
                        required
                    />
                    <textarea
                        name="description"
                        placeholder="Descricao da tarefa"
                        className="inputTex"
                        value={formData.description}
                        onChange={handleChange}
                        disabled={loading}
                        required
                    />
                    <select
                        name="userId"
                        className="inputTex"
                        value={formData.userId}
                        onChange={handleChange}
                        disabled={loading || loadingUsers}
                        required
                    >
                        <option value="">
                            {loadingUsers ? 'Carregando usuarios...' : 'Usuario gerente'}
                        </option>
                        {users.map((user) => (
                            <option key={user.id_user} value={user.id_user}>
                                {user.userName} {user.active ? '(gerente)' : '(nao gerente)'}
                            </option>
                        ))}
                    </select>
                    {selectedUser && !selectedUser.active && (
                        <p className="formError">Apenas usuario gerente pode criar tarefa.</p>
                    )}
                    <input
                        type="date"
                        name="startDate"
                        className="inputDate"
                        value={formData.startDate}
                        onChange={handleChange}
                        disabled={loading}
                        required
                    />
                    <input
                        type="date"
                        name="endDate"
                        className="inputDate"
                        value={formData.endDate}
                        onChange={handleChange}
                        disabled={loading}
                        required
                    />
                    <button type="submit" className="adTask" disabled={loading || loadingUsers || !selectedUser?.active}>
                        {loading ? 'Adicionando...' : 'Adicionar Tarefa'}
                    </button>
                </form>
            </div>
        </div>
    )
}
