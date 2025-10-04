import lists from "../utils/list";
import "../Css/home.css";
function ToDoItem(props){
    return(
        <div className="item">
            <span id="title">{props.data.task}</span><br/>
            <label>Task-Id : {props.data.id}</label><br/>
            <label>{props.data.status == "completed" ? "Status: " + props.data.status +"✅" : "Status: " + props.data.status + "❌"}</label><br/>
            <label>Time : {props.data.time}</label><br/>
            <label>Desc: {props.data.desc}</label><br/>
        </div>
    )
}
export default ToDoItem