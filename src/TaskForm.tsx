import React, { useState } from 'react';

interface TaskFormProps {
    onAddTask: (content: string) => void;
}

const TaskForm: React.FC<TaskFormProps> = ({ onAddTask }) => {
    const [newContent, setNewContent] = useState<string>("");

    const handleClick = () => {
        if (!newContent.trim()) {
            alert("Task's content missing!");
            return;
        }
        
        onAddTask(newContent); 
        setNewContent("");
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            handleClick();
        }
    };
    
    return (
        <div className="new-task">
            <input
                type="text"
                placeholder="Nouvelle tâche..."
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
                onKeyDown={handleKeyDown}
            />
            <button onClick={handleClick}>Nouvelle Tâche</button>
        </div>
    );
};

export default TaskForm;