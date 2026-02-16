import React from "react";
import type { Task } from "../models/models";

interface SingleTaskProps {
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  selectedTask: Task;
  setSelectedTask: React.Dispatch<React.SetStateAction<Task | null>>;
}

export default function SingleTask({ setTasks, selectedTask, setSelectedTask }: SingleTaskProps) {

  function handleUpdate(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    console.log("Updating task:", selectedTask);
    setTasks((prevTasks) =>
      prevTasks.map((t) =>
        t.id === selectedTask.id ? { ...t, name: selectedTask.name, completed: selectedTask.completed } : t,
      ),
    );
  }

  function handleDelete(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    console.log("Deleting task:", selectedTask);
    setTasks((prevTasks) => prevTasks.filter((t) => t.id !== selectedTask.id));
    setSelectedTask(null);
  }

  return (
    <div className="single-task">
      <div className="single-task-props">
        <span>ID: {selectedTask.id}</span>
        <div>
          <span>Name: </span>
          <input value={selectedTask.name} type="text" onChange={(e) => {
            setSelectedTask((prev) => prev ? { ...prev, name: e.target.value } : null);
          }} />
        </div>
        <div>
          <span>Completed:</span>
          <input
            type="checkbox"
            checked={selectedTask.completed}
            onChange={() => {
              setSelectedTask((prev) => prev ? { ...prev, completed: !prev.completed } : null);
            }}
          />
        </div>
      </div>
      <div className="single-task-btns">
        <button onClick={(e) => handleUpdate(e)}>Save</button>
        <button onClick={(e) => handleDelete(e)}>Delete</button>
      </div>
    </div>
  );
}
