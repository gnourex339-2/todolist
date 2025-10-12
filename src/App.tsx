import { tasksCollection } from './data';
import { useState } from 'react';
import './App.css'
import { createTask, type Task} from './Task';
export type someoneprops = {
  name :string;
  gender : "male" | "female";
  height :number;
}
var HelloSomeone = ({name,gender,height} : someoneprops) => 
  {
    return <>Hello {name}, u are a {height} m {gender}</>
  }; 


function App() {
  const [tasks, setTasks] = useState<Task[]>(tasksCollection);
  const [newContent, setNewContent] = useState<string>("");
  function addNewTask(c:string){
    const t:Task = createTask(c,"to do",new Date());
    setTasks(prev => [t, ...prev]);
  }
  function handleClick(c:string){
    if(!c.trim()){
      alert("Task's content missing!");
    }
    else addNewTask(c)
    setNewContent("");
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
  return (
    <main>
    <h1>Todo List</h1>
    <h4>Nombre de tâches : <>{tasks.length}</> </h4>
    <div className="new-task">
      <input
      type="text"
      placeholder="Nouvelle tâche..."
      value={newContent}
      onChange={(e) => setNewContent(e.target.value)}
      />
      <button  onClick={()=>handleClick(newContent)}>Nouvelle Tâche</button>
    </div> 
    <p>
      <ul className="task-list">
        {tasks.map((task) => (
          <li 
            key={task.id} 
            className="task-item"   
            task-status={task.status}
            onClick={() => toggleStatus(task.id)}
          >
            <span className="task-content">{task.content}</span>
            <span className="status-badge">
              {task.status} {task.status==="to do" ? "⏳":task.status==="doing"?"⌚️":"✅"}
            </span>
          </li>
        ))}
      </ul>
    </p>
   
    </main>
  )
}


export default App
