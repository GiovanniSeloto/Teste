import { useState } from "react";
import { TaskModal } from "../TaskModel/TaskModel";
import type { TaskData } from "../../api/Task";
import "./ModalButton.css";

interface ModalButtonProps{
    selectedTeamId?: number;
    onTaskCreated?: (task: TaskData) => void;
}

export function ModalButton({selectedTeamId, onTaskCreated}: ModalButtonProps){
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false)

    const openModal = () => {
        setIsModalOpen(true)
    }

    const closeModal = () => {
        setIsModalOpen(false)
    }

    const handleTaskCreated = (task: TaskData) => {
        if (onTaskCreated){
            onTaskCreated(task)
        }
    }

    return (
        <>
            <div className="ButtonArea">
                <button className="ButtonRegister" onClick={openModal} disabled={selectedTeamId === undefined}>
                    Criar Tarefa
                </button>
            </div>
            <TaskModal
                isOpen={isModalOpen}
                selectedTeamId={selectedTeamId}
                onClose={closeModal}
                onTaskCreated={handleTaskCreated}
            />
        </>
    )
}
