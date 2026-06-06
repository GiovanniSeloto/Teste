import { useState } from "react";
import { TaskModal } from "../TaskModel/TaskModel";
import type { TaskData } from "../../api/Task";
import "./ModalButton.css";

interface ModalButtonProps{
    onTaskCreated?: (task: TaskData) => void;
}

export function ModalButton({onTaskCreated}: ModalButtonProps){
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
                <button className="ButtonRegister" onClick={openModal}>
                    Criar Tarefa
                </button>
            </div>
            <TaskModal
                isOpen={isModalOpen}
                onClose={closeModal}
                onTaskCreated={handleTaskCreated}
            />
        </>
    )
}
