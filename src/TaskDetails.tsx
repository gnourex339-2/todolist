
import React from 'react';
import { useParams, useNavigate } from 'react-router';
import { type Task } from './Task';

interface TaskDetailsProps {
    tasks: Task[];
    onToggleStatus: (taskId: string) => void;
    onDeleteTask: (taskId: string) => void;
}

const TaskDetails: React.FC<TaskDetailsProps> = ({ tasks, onToggleStatus, onDeleteTask }) => {
    const { taskId } = useParams<{ taskId: string }>();
    const navigate = useNavigate();

    const task = tasks.find(t => t.id === taskId);

    if (!task) {
        return (
            <div>
                <h2>Tâche introuvable</h2>
                <p>La tâche avec l'ID "{taskId}" n'existe pas.</p>
                <button onClick={() => navigate("/")}>Retour à la liste</button>
            </div>
        );
    }

    const handleToggle = () => {
        onToggleStatus(task.id);
    };

    const handleDelete = () => {
        onDeleteTask(task.id);
        navigate("/"); 
    };

    return (
        <div className="task-details-card">
            <h2>Détails de la tâche</h2>
            <p><strong>Contenu:</strong> {task.content}</p>
            <p><strong>Statut:</strong> 
                <span className="status-badge" task-status={task.status}>
                    {task.status} {task.status === "to do" ? "⏳": task.status === "doing" ? "⌚️" : "✅"}
                </span>
            </p>
            <p><strong>ID:</strong> {task.id}</p>
            <p><strong>Créée le:</strong> {task.createdAt.toLocaleString()}</p>
            <p><strong>Complétée/Mise à jour le:</strong> {task.completedAt?.toLocaleString() || "N/A"}</p>

            <div style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
                <button onClick={handleToggle}>
                    Basculer le statut
                </button>
                {task.status === "done" && (
                    <button onClick={handleDelete} style={{ backgroundColor: '#dc3545', color: 'white' }}>
                        Supprimer la tâche
                    </button>
                )}
                <button onClick={() => navigate("/")}>Retour à la liste</button>
            </div>
        </div>
    );
};

export default TaskDetails;