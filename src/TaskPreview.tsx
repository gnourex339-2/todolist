import React from 'react';
import { type Task } from './Task';
import { useNavigate } from 'react-router-dom'
interface TaskPreviewProps {
    task: Task;
    onToggleStatus: (taskId: string) => void; 
}

    
const TaskPreview: React.FC<TaskPreviewProps> = ({ task, onToggleStatus }) => {
    const navigate = useNavigate()
    const handleDetailsClick = (e: React.MouseEvent) => {
        e.stopPropagation(); // Empêche le clic de bascule de statut de se déclencher aussi
        navigate(`/tasks/${task.id}`);
    };
    return (
        <li 
            key={task.id} 
            className="task-item"   
            task-status={task.status}
            onClick={() => onToggleStatus(task.id)} 
        >
            <span className="task-content">{task.content}</span>
            <button 
                onClick={handleDetailsClick} 
                className="details-icon-button" 
                title="Voir les détails"
            >
                ℹ
            </button>
            <span className="status-badge">
                {task.status} {task.status === "to do" ? "⏳": task.status === "doing" ? "⌚️" : "✅"}    
            </span>
        </li>
    );
};

export default TaskPreview;