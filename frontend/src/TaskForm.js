import React, { useState } from "react";
import axios from "axios";

function TaskForm() {

  const [title, setTitle] = useState("");

  const addTask = async () => {
    await axios.post("http://localhost:5000/tasks",{title});
    window.location.reload();
  };

  return (
    <div>
      <input
        value={title}
        onChange={(e)=>setTitle(e.target.value)}
        placeholder="Enter task"
      />
      <button onClick={addTask}>Add</button>
    </div>
  );
}

export default TaskForm;