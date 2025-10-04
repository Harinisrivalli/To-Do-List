import { useState } from "react";
import "../Css/home.css";
import ToDoList from "./To-Do-List";
export default function Header(){
    const [task,setNewTask] = useState({});
    const obj = {};
    function handleclick() {
        const obj = {
            task: document.getElementById("task").value,
            status: document.getElementById("status").value,
            time: document.getElementById("time").value,
            desc: document.getElementById("desc").value
        };
        setNewTask(obj);
    }
    return(
        <>
            <div id ="bhead">
                <div id="addtask" className="addtt">
                    <label htmlFor="task">Task: </label>
                    <input id="task" type="text" required></input><br/><br/>

                    <label htmlFor="time">Time: </label>
                    <input type="text" id="time" required></input><br/><br/>

                    <label htmlFor="status">Status: </label>
                    <input type="text" id="status" required></input><br/><br/>

                    <label htmlFor="desc">Desc: </label>
                    <textarea id="desc" rows="2" columns ="3" required></textarea><br/><br/>

                    <button id="btn" onClick={handleclick}>Add Task</button>
                </div>
            </div><br/><br/>
            <ToDoList data = {task}></ToDoList>
        </>
    )
};
