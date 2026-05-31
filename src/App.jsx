import './App.css'
import { useEffect, useState } from 'react'

const App = () => {
  
  const[task,setTask]=useState('')
   const[titleTask,settitleTask]=useState('')
  const[tasks,setTasks]=useState(() => {
  const savedTasks = localStorage.getItem("tasks");

  return savedTasks
    ? JSON.parse(savedTasks)
    : [];
});



// useEffect(()=>{
//     let savedTasks= localStorage.getItem("tasks")
//     if(savedTasks){
//       setTasks(JSON.parse(savedTasks))
//     }
//   },[])

  useEffect(()=>{
   localStorage.setItem("tasks",JSON.stringify(tasks))
  },[tasks])
   
  
  function addTask(){
   
    if(task.trim() === "") 
    return;
    setTasks([...tasks, {
      title:titleTask,
      text:task,
      completed:false
    }])

    setTask("")
    settitleTask("")


  }
 
  function deleteTask(clickedIndex){
    const newTasks=tasks.filter((item,index)=>{
      return index!== clickedIndex
      
    })
setTasks(newTasks)
    
  }

  function toggle(clickedindex){
   let updatedTask= tasks.map((item,index)=>{
      if(index===clickedindex){
        return {...item,
          completed:!item.completed}
      }
      return item;
    })
    setTasks(updatedTask)
  }
  return (
    
  <div className="todoContainer">

  <h1 className="appTitle">My Todo App</h1>

  <div className="formSection">

    <label>Task Title</label>

    <input
      type="text"
      placeholder="Enter task title"
      value={titleTask}
      onChange={(e) => settitleTask(e.target.value)}
    />

    <label>Task Description</label>

    <textarea
      placeholder="Enter task description"
      value={task}
      onChange={(e) => setTask(e.target.value)}
    />

    <button onClick={addTask}>
      Add Task
    </button>

  </div>

 <div className="taskContainer">

  {
    tasks.length === 0 ? (

      <p className="emptyTask">
        No Tasks Yet 🚀
      </p>

    ) : (

      tasks.map((item, index) => (
        
        <div className="taskCard" key={index}>

          <h2
            className={
              item.completed
                ? "completedTitle"
                : ""
            }
          >
            {item.title}
          </h2>

          <p
            className={
              item.completed
                ? "completedText"
                : ""
            }
          >
            {item.text}
          </p>

          <div className="actions">

            <button
              onClick={() => toggle(index)}
            >
              {
                item.completed
                  ? "Completed"
                  : "Complete"
              }
            </button>

            <button
              onClick={() => deleteTask(index)}
            >
              Delete
            </button>

          </div>

        </div>

      ))

    )
  }

</div>

</div>
  )
}

export default App
