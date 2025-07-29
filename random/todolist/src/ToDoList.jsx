import React, { useEffect, useState} from "react"

import { FaRegTrashAlt } from "react-icons/fa";
import { FaChevronUp } from "react-icons/fa";
import { FaChevronDown } from "react-icons/fa";
import { FaPencil } from "react-icons/fa6";
import { FaCheck } from "react-icons/fa";
function ToDoList() {
    
    const [tasks, setTasks] = useState(()=>{
        const saved = localStorage.getItem("tasks");
        return saved ? JSON.parse(saved) : [];
    });
    const [newTask, setNewTask] = useState([]);
    const [editingTask, setEditingTask] = useState([]);
    const [editingIndex, setEditingIndex] = useState(null);
    
    useEffect(()=>{
        localStorage.setItem("tasks", JSON.stringify(tasks));
    },[tasks]);

    function handleInputChange(e){
        setNewTask(e.target.value);
    }

    function addTask() {
        if (newTask.trim() !== ""){ //se mesmo juntando nao tiver nada
            setTasks(t=> [...t, newTask]);
            setNewTask("");
        }
    }

    function deleteTask(index) {
        const updatedTasks = tasks.filter((_, i) => i !== index); // passa todos menos o com index escolhido
        setTasks(updatedTasks);
    }
    
    function editTask(index) {
        if (editingIndex == index) {
            if (editingTask.trim() !== "") {
                const updatedTasks=[...tasks];
                updatedTasks[index] = editingTask;
                setTasks(updatedTasks);
            }
            setEditingIndex(null);
            setEditingTask("")
        }
        else {
            setEditingIndex(index);
            setEditingTask(tasks[index]);
        }
    }

    function moveTaskUp(index) {
        if (index>0){ 
            const updatedTasks = [...tasks];
            [updatedTasks[index], updatedTasks[index-1]] = [updatedTasks[index-1], updatedTasks[index]];
            setTasks(updatedTasks);
        }
    }

    function moveTaskDown(index) {
        if (index<tasks.length-1){
            const updatedTasks = [...tasks];
            [updatedTasks[index], updatedTasks[index+1]] = [updatedTasks[index+1], updatedTasks[index]];
            setTasks(updatedTasks);
        }
    }


    return (
    <div className="to-do-list">
        <h1>TO DO</h1>
        <div>
            <input
                type="text"
                placeholder="Enter a task..."
                value={newTask}
                onChange={handleInputChange}
                onKeyDown={e => e.key === 'Enter' ? addTask():''}
            />
            <button
                className="add-button"
                onClick={addTask}>
                Add
            </button>

            <ol>
                {tasks.map((task, index) => 
                    <li key={index}>
                        
                        {editingIndex === index ? (
                            <>
                                <input
                                    type="text"
                                    className="text"
                                    value={editingTask}
                                    onChange={(e) => setEditingTask(e.target.value)}
                                />
                            </>
                        ) : (
                            <span className="text">{task}</span>
                        )}

                        <button 
                            className="move-button" 
                            onClick={()=>moveTaskUp(index)}>
                            <FaChevronUp />
                        </button>
                        <button 
                            className="move-button" 
                            onClick={()=>moveTaskDown(index)}>
                            <FaChevronDown />
                        </button>
                        <button 
                            className="edit-button" 
                            onClick={() => editTask(index)}>
                            {editingIndex === index ? <FaCheck /> : <FaPencil />}
                        </button>
                        <button 
                            className="delete-button" 
                            onClick={()=>deleteTask(index)}>
                            <FaRegTrashAlt  />
                        </button>
                    </li>    
                )}
            </ol>

        </div>
    </div>)
}
export default ToDoList