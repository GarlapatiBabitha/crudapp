import React, { useEffect, useState } from "react";
import axios from "axios";

function TaskList(){

const [tasks,setTasks]=useState([]);

useEffect(()=>{
axios.get("http://localhost:5000/tasks")
.then(res=>setTasks(res.data));
},[]);

const deleteTask = async(id)=>{
await axios.delete(`http://localhost:5000/tasks/${id}`);
window.location.reload();
}

return(
<div>
{tasks.map(task=>(
<div key={task._id}>
{task.title}
<button onClick={()=>deleteTask(task._id)}>Delete</button>
</div>
))}
</div>
)
}

export default TaskList;