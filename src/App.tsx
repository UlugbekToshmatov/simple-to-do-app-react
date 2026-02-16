import { useState } from 'react'
import './App.css'
import type { Task } from './models/models';
import Input from './components/Input';
import Tasks from './components/Tasks';

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);

  function handleTaskCreation(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formElement = e.currentTarget;
    const formData = new FormData(formElement);
    const taskName = formData.get('task-name') as string;
    console.log('Task created:', taskName);
    setTasks(prevTasks => [
      ...prevTasks,
      {
        id: Date.now(),
        name: taskName,
        completed: false
      }
    ]);
    formElement.reset();
  }

  return (
    <>
      <Input handleTaskCreation={handleTaskCreation} />
      <Tasks tasks={tasks} setTasks={setTasks} />
    </>
  )
}

export default App
