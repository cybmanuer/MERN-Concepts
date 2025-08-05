import React,{useState} from 'react'

import Button from './button.jsx'
import {inpstyle} from './FunctionUpadate.jsx'

function Todolist(){

    const [tasks,setTask] = useState([])

    function addTask(){
        const Task = document.getElementById("taskName").value;
        if(Task!==''){
            document.getElementById("taskName").value="";
            setTask( t=> ([...t, Task]))
        }
    }

    function deleteTask(index){
        setTask(tasks.filter((Element,i) => i!==index))
    }

    function moveBelow(i){
         setTask(prevTasks => {
            if (i < 0 || i >= prevTasks.length - 1) { // Out of bounds: nothing to swap
                return prevTasks;
            }
            // first Clone the array before modifying the orginal one 
            const newTasks = [...prevTasks];

            // 2. Swap elements at i and i+1
            [newTasks[i], newTasks[i + 1]] = [newTasks[i + 1], newTasks[i]];

            // 3. Return the new array
            return newTasks;
        });

    }


    return (
        <div style={mainStyle}>
            <h1>ToDoList App</h1>
            <input style={inpstyle} id="taskName" placeholder='Enter the Task'/>
            <Button name="Add task" onClick={addTask}></Button>
            <ul style={{width:"60%",listStyleType: "none", marginLeft:"20%"}}>
                {tasks.map( (task,index)=> 
                                        <li key={index} style={liStyle}>
                                            {task}
                                            <div style={btnContainerStyle}>
                                                <button style={btnStyle} name="Delete" onClick={()=> deleteTask(index)}>Delete</button>
                                                <button style={btnStyle} name="MoveAbove" onClick={()=> moveBelow(index)}>Swap</button>
                                            </div>
                                        </li>
                )}
            </ul>


        </div>
    )
}

const mainStyle={border:"2px solid black",padding:"10px", margin:"50px",color:"white",backgroundColor : "Black",  boxShadow: '0 2px 8px rgba(8, 248, 236, 0.8)',
}



const liStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  background: '#e6f2ff',
  borderRadius: '8px',
  padding: '8px 14px',
  marginBottom: '10px',
  fontSize: '17px',
  color:"black"
};

const btnStyle = {
  background: '#0088cc',
  color: 'white',
  border: 'none',
  borderRadius: '4px',
  padding: '4px 12px',
  cursor: 'pointer',
  fontSize: '15px',
};

const btnContainerStyle = {
  display: 'flex',
  gap: '8px',
};

export default  Todolist


22230613352