import React from "react";

interface InputProps {
  handleTaskCreation: (e: React.FormEvent<HTMLFormElement>) => void;
  // setTaskName: (name: string) => void;
}

export default function Input({ handleTaskCreation }: InputProps) {
  const inputRef = React.useRef<HTMLInputElement>(null);

  return (
    <div className="form-container">
      <form
        className="form-input"
        onSubmit={(e) => {
          handleTaskCreation(e)
          inputRef.current?.blur();
        }}
        onChange={(e) => {
          console.log("Task name:", e.target.value);
        }}
      >
        <label htmlFor="task-name">Task name:</label>
        <input
          id="task-name"
          name="task-name"
          type="text"
          placeholder="Learning Objective C..."
        />
        <button type="submit">Create</button>
      </form>
    </div>
  );
}
