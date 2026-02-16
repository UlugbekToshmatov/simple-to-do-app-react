import React, { useState } from 'react'
import type { Task } from '../models/models';
import SingleTask from './SingleTask';

interface TasksProps {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>
}

export default function Tasks({tasks, setTasks}: TasksProps) {
  const [selectedTask, setSelectedTask] = useState<Task | null>(null)

  return (
    <div className="tasks-board">
      <div className='tasks-list'>
        <h2 className='title'>{tasks.length > 0 ? "Tasks" : ""}</h2>
        {tasks.map((task) => (
          <div key={task.id} className="task" onClick={() => setSelectedTask(task)}>
            <span>{task.name}</span>
          </div>
        ))}
      </div>
      <div className="task-details">
        {selectedTask ?
          <SingleTask setTasks={setTasks} selectedTask={selectedTask} setSelectedTask={setSelectedTask} /> : (
          tasks.length > 0 && <p>Select a task to see details</p>
        )}
      </div>
    </div>
  );
}
