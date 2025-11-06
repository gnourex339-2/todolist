import React from 'react';
import TaskPreview from './TaskPreview';
import { type Task } from './Task';

interface TasksMasterProps {
    tasks: Task[];
    onToggleStatus: (taskId: string) => void;
    onDeleteTask: (taskId: string) => void; 
    filter:"all"|"to do"|"done"|"doing"
}

const TasksMaster: React.FC<TasksMasterProps> = ({ tasks, onToggleStatus,onDeleteTask,filter }) => {
    return (
        <p>
            <ul className="task-list">
            {tasks.map((task) => (
                <div key={task.id} className="task-item-container"> 
                    {   
                        task.status === filter || filter === "all"?
                        <TaskPreview 
                        task={task} 
                        onToggleStatus={onToggleStatus} 
                        />:null
                    }
                    {task.status === "done" ? (
                        <button 
                            onClick={(e) => {
                                e.stopPropagation(); 
                                onDeleteTask(task.id);
                            }}
                            className="delete-icon-button"
                            title="Supprimer la tâche"
                        >
                            🗑️
                        </button>
                    ):null}
                </div>

            ))}
            </ul>
        </p>
    );
};

export default TasksMaster;