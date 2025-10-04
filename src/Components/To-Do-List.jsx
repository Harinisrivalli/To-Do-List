import lists from "../utils/list";
import ToDoItem from "./To-Do-Item";
import "../Css/home.Css";
import { useState , useRef} from "react";
function ToDoList(props){
    const [datalists,setDataLists] = useState(lists);
    const [taskId,setTaskId] = useState();
    const lastAdded = useRef("");

    function addtask() {
        if (props.data && props.data.task && lastAdded.current !== props.data.task) {
            const lastIndex = datalists.length;
            const obj1 = { ...props.data, id: lastIndex + 1 };
            setDataLists([...datalists, obj1]);
            lastAdded.current = props.data.task; 
        }
    }

    function deletetask(){
        var id = parseInt(taskId);
        const filteredList = datalists.filter(item => item.id !== id);
        setDataLists(filteredList);
        setTaskId("");
    }

    function edittask(){
        var id = parseInt(taskId);
        const taskname = prompt("Enter Task Name");
        const status = prompt("Enter Status");
        const time = prompt("Enter Time");
        const desc = prompt("Enter Desc");
        const newList = datalists.map(item =>
            item.id === id ? {...item, task:taskname ,status,time,desc}:item
        );
        setDataLists(newList);
        setTaskId("");
    }
    function movetask() {
        const id = parseInt(taskId);
        if (!id) return;

        const newList = datalists.map(item =>
            item.id === id ? { ...item, status: "completed" } : item
        );
        setDataLists(newList);
        setTaskId("");
    }
    addtask();
    return(
        <>
            <label htmlFor="taskid">TaskId: </label>
            <input type="number" id="taskid" value={taskId} onChange={e => setTaskId(e.target.value)}></input>&nbsp;
            <img src="../image/delete.png" alt="Delete" width="20px" height="20px" id="delimg" onClick={deletetask}></img>
            <img src="../image/edit.png" alt="Edit" width="24px" height="24px" id="editimg" onClick={edittask}></img>
            <img src="../image/mark.jpeg" alt="Mark as Completed" width="24px" height="24px" id="moveimg" onClick={movetask}></img><br/><br/>
            <div className="content-1">
                {datalists.map(item =>{
                        return <ToDoItem key ={item.id} data={item}></ToDoItem>
                    })
                }
            </div>
        </>
    )
}
export default ToDoList;