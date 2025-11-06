import { tasksCollection } from './data';
import { useState } from 'react';
import './App.css';
import { createTask, type Task} from './Task';
import { BrowserRouter, Routes, Route, Outlet, Link } from 'react-router-dom';

import TaskForm from './TaskForm';
import TaskFilter from './TaskFilter';
import TasksMaster from './TasksMaster'; 
import TaskDetails from './TaskDetails'; 

const AppLayout: React.FC = () => {
    return (
        <main>
            
            <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
                <h1>Todo List</h1>
            </Link>
            <Outlet /> 
        </main>
    );
}
function App() {
  const [tasks, setTasks] = useState<Task[]>(tasksCollection);
  const [filterinput, setFilter] = useState<"all"|"to do"|"done"|"doing">("all");
  
  function addNewTask(content: string){
    const t:Task = createTask(content, "to do", new Date());
    setTasks(prev => [t, ...prev]);
  }
  
  function toggleStatus(id: string) {
    setTasks(prev =>
      prev.map(t => {
        if (t.id !== id) return t;
        let nextStatus: "to do" | "doing" | "done";
        if (t.status === "to do") nextStatus = "doing";
        else if (t.status === "doing") nextStatus = "done";
        else nextStatus = "to do";
        return { ...t, status: nextStatus, completedAt: new Date() };
      })
    );
  }
  function deleteTask(id: string) {
    const confirmed = window.confirm("Êtes-vous sûr de vouloir supprimer cette tâche ?");
    if (!confirmed) return;
    setTasks(prev => prev.filter(t => t.id !== id));
  }
  
    return (
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<AppLayout />}>
                
                <Route index element={
                    <>
                        <h4>Nombre de tâches : <>{tasks.length}</> </h4>
                        <TaskForm onAddTask={addNewTask}/>
                        <TasksMaster 
                            tasks={tasks} 
                            onDeleteTask={deleteTask}
                            onToggleStatus={toggleStatus}
                            filter = {filterinput}
                        />
                    </>
                } />

                <Route path="tasks/:taskId" element={
                    <TaskDetails 
                        tasks={tasks}
                        onToggleStatus={toggleStatus}
                        onDeleteTask={deleteTask}
                    />
                } />
                
            </Route>

            <Route path="*" element={
                <main>
                    <h1>404 - Page non trouvée</h1>
                    <Link to="/">Retour à la liste</Link>
                </main>
            } />
        </Routes>
    </BrowserRouter>
  )
}

export default App