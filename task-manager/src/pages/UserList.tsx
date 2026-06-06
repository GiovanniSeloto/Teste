import { useState, useEffect } from "react";
import { userTask } from "../api/Task";
import type { TaskData } from "../api/Task";


function UserList(){
    const [task, setTask] = useState<TaskData[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect( () => {
    userTask.getAll()
        .then(res =>{
            setTask(res.data);
            setLoading(false)
        })
        .catch(err => {
            setError(err.response?.data?.message || "Falha ao carregar tarefas ");
            setLoading(false)
        })
    }, []);

    if (loading) return <p>Loading...</p>;
    if (error) return <p style={{ color: "red" }}>{error}</p>;

    return(
        <div>
            <h2>Task</h2>
                {task.map((s, index) => (
                    <div key={s.id ?? `${s.name}-${index}`}  style={{ padding: "12px", borderBottom: "1px solid #eee" }}>
                        <strong>{s.name}</strong>
                    </div>    
                ))}
        </div>
    );
}

export default UserList;

