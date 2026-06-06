import "./TaskModel.css"
import { userTask} from "../../api/Task";
import type { TaskData } from "../../api/Task";
import React, { useState } from "react";

interface TaskModalProps{
    isOpen: boolean;
    onClose: () => void;
    onTaskCreated?: (task: TaskData) => void
}

export function TaskModal({isOpen, onClose, onTaskCreated}: TaskModalProps){

    const [formData, setFormData] = useState({
        name: '',
        description: '', 
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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
            setError('O título é obrigatório');
            setLoading(false);
            return;
        }

        if (!formData.description.trim()) {
            setError('A descrição é obrigatória');
            setLoading(false);
            return;
        }

        try {
            // Preparando dados no formato que sua API espera
            const taskToCreate = {
                name: formData.name,
                description: formData.description,
                status: 'pendente' as const// Status inicial
            };

            console.log('Enviando tarefa:', taskToCreate);
            
            const response = await userTask.create(taskToCreate);
            
            console.log('Resposta da API:', response.data);

            if (onTaskCreated) {
                onTaskCreated(response.data);
            }
            
            setFormData({
                name: '',
                description: '',
            });
            
            onClose();
            
        } catch (err: any) {
            console.error(' Erro ao criar tarefa:', err);
            if (err.response) {
                setError(err.response.data?.message || `Erro ${err.response.status}: ${err.response.statusText}`);
            } else if (err.request) {
                setError('Erro de conexão. Verifique se o servidor está rodando.');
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
                <h1 className="titleModel"> Adicionar Tarefa</h1>
                    <form onSubmit={handleSubmit}>
                        <input 
                            type="text" 
                            name="name"
                            placeholder="Título da tarefa" 
                            className="inputTex"
                            value={formData.name}
                            onChange={handleChange}
                            disabled={loading}
                            required
                        />
                        <textarea 
                            type="text" 
                            name="description"
                            placeholder="Descrição da tarefa" 
                            className="inputTex"
                            value={formData.description}
                            onChange={handleChange}
                            required
                        />
                        <input 
                            type="date" 
                            name="DataInicio" 
                            className="inputDate"
                        />
                        <input 
                            type="date" 
                            name="DataEntrega" 
                            className="inputDate"
                        />
                        <button type="submit" className="adTask" disabled={loading}> 
                            {loading ? 'Adicionando...' : 'Adicionar Tarefa'} 
                        </button>
                    </form>
                </div>
            </div>
    )
}
