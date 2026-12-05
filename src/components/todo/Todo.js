import React from 'react'
import { useState } from 'react';
import { FaTrashAlt } from "react-icons/fa";
import { FaCheckCircle } from "react-icons/fa";
import { FaRegCheckCircle } from "react-icons/fa";


function Todo() {
    const [task,setTask]=useState("");
    const [tasks,setTasks]=useState([]);
    
    const [doneTasks,setDoneTasks]=useState([]);

    function affiche(){
        if(task.trim()!==""){
            setTasks([...tasks,task]);
            setTask("");
        }
        
    }

    function Done(index){
        setDoneTasks([...doneTasks,tasks[index]]);
        setTasks(tasks.filter((elt,i)=>i!==index));
    }


  return (
    <div>
        <div className="flex mt-4 gap-4">
            <input type="text" placeholder="Add today's task ..." value={task} onChange={(event)=>setTask(event.target.value)} className="input input-bordered w-full ml-2 bg-white"/>
            <button className="btn bg-primary mr-2 text-white hover:text-base-content" onClick={affiche} >Add task</button>
        </div>
        <ul>
            {tasks.map((element,i)=>(
                <li key={i} className="rounded-lg mt-3 mx-2 p-2 flex justify-between items-center bg-base-100 border border-gray-300 shadow-md ">
                    
                        <span className="ml-6 ">{element}</span>
                        <div className="flex gap-2">
                            <button className="btn bg-gray-200 " onClick={()=>Done(i)} ><FaRegCheckCircle/></button>
                            <button className="btn bg-red-200 " onClick={()=>setTasks(tasks.filter((elt,index)=>index!==i))}><FaTrashAlt/></button>
                        </div>
                   
                </li>
            ))

            }
        </ul>
        <ul>
            {doneTasks.map((element,i)=>(
                <li key={i} className="rounded-lg mt-3 mx-2 p-2 flex justify-between items-center bg-base-100 border border-gray-300 shadow-md ">
                    <span className="text-gray-400 line-through ml-6">{element}</span>
                    <div className="flex gap-2">
                        <button className="btn bg-gray-200 "  ><FaCheckCircle/></button>
                        <button className="btn bg-red-200 " onClick={()=>setDoneTasks(doneTasks.filter((elt,index)=>index!==i))}><FaTrashAlt/></button>
                    </div>
                </li>
            ))

            }
        </ul>
    </div>
  )
}

export default Todo