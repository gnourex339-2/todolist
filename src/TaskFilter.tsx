import React, { useState } from 'react';

interface TaskFilterProps {
    onFilterChange: () => void;
    filter:"all"|"to do"|"done"|"doing";
}

const TaskFilter: React.FC<TaskFilterProps> = ({ onFilterChange,filter }) => {
    const [Newfilter, setFilter] = useState<"all"|"to do"|"done"|"doing">("all");

    const handleClick = () => {
        
    };

    return (
        <div className="task-filter">
            <input
                type="text"
                placeholder="Nouvelle tâche..."
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
            />
            <button onClick={handleClick}>Nouvelle Tâche</button>
        </div>
    );
};

export default TaskFilter;