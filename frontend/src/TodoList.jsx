// import {useState} from "react";
// import Alert from "./components/alert";
/*
function TodoList (){
    const [inputs, setInputs] = useState({
    YourName: 'Jevin',
    Task_1: false,
    Task_2: false
  });
  const handleChange = (e) => {
    const target = e.target;
    const value = target.type === 'checkbox' ? target.checked : target.value;
    const name = target.name;
    setInputs(values => ({...values, [name]: value}))
  }
 const handleSubmit = (event) => {
    let a = '';
    if (inputs.Task_1) a += ' Taks_1 '; 
    if (inputs.Task_2) {
      if (inputs.Task_1) a += ' and ';
      a += ' Task_2 ';
    }
    if (a == '') a = 'Not';
    alert(` ${inputs.firstname} Your task status is: ${a} completed`);
    event.preventDefault();
  };
    return(
    <form onSubmit={handleSubmit}>
      <label>Name:
      <input 
        type="text" 
        name="firstname" 
        value={inputs.firstname} 
        onChange={handleChange}
      />
      </label>

      <p>Task-1: 
        <input 
        type = "text"
        />
      </p>
      <p>Task-2: 
        <input 
        type = "text"
        />
      </p>
      <label>Task_1:
      <input 
        type="checkbox" 
        name="Task_1" 
        checked={inputs.Task_1} 
        onChange={handleChange}
      />
      </label>
      <label>Task_2:
        <input 
          type="checkbox" 
          name="Task_2" 
          checked={inputs.Task_2} 
          onChange={handleChange}
        />
        </label>
        <button type="submit">Submit</button>
    </form>

)
}


/* ##################################################################################
*/
/*
function TodoList() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() === "") return;
    setTasks([...tasks, task]);
    setTask("");
  };

  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  return (
    <div className="container">

      <input className='taskBox'
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter a task"
      />
      <button className="click_me"onClick={addTask}>ADD</button>

      <ul>
        {tasks.map((t, index) => (
          <li className="Tasks" key={index} onClick={() => deleteTask(index)}>
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}
/*
#################################################################################
*/

// export default TodoList;



// function TodoApp() {
//   const [name, setName] = useState("");
//   const [taskInput, setTaskInput] = useState("");
//   const [tasks, setTasks] = useState([]);

//   const addTask = () => {
//     if (taskInput.trim() === "") return;

//     setTasks([...tasks, { text: taskInput, completed: false }]);
//     setTaskInput("");
//   };

//   const toggleTask = (index) => {
//     const updatedTasks = tasks.map((task, i) =>
//       i === index ? { ...task, completed: !task.completed } : task
//     );
//     setTasks(updatedTasks);
//   };

//     const handleSubmit = (e) => {
//     e.preventDefault();

//     const completed = tasks.filter(t => t.completed).map(t => t.text);
//     const notCompleted = tasks.filter(t => !t.completed).map(t => t.text);

//     alert(
//       `${name}\n\n` +
//       `Completed: ${completed.length ? completed.join(", ") : "None"}\n` +
//       `Not Completed: ${notCompleted.length ? notCompleted.join(", ") : "None"}`
//     );
//   };

//   return (

//     <form onSubmit={handleSubmit}><h2 className="title">To-Do List</h2>

//       <input className="name_box"
//         type="text"
//         placeholder="Your name"
//         value={name}
//         onChange={(e) => setName(e.target.value)}
//       />

//       <br /><br />

//       <input className="task_box"
//         type="text"
//         placeholder="Enter a task"
//         value={taskInput}
//         onChange={(e) => setTaskInput(e.target.value)}
//       />
//       <button className="add_button" type="button" onClick={addTask}>+</button>

//       <br /> <br/>

//       {tasks.map((task, index) => (
//         <div className="example" key={index}>
//           <input
//             type="checkbox"
//             checked={task.completed}
//             onChange={() => toggleTask(index)}
//           />
//           {task.text}
//         </div>
        
//       ))}

//       <br />

//       <button className="submit_button" type="submit">Submit</button>

//     </form>

//   );
// }

// export default TodoApp;

// function TodoList() {
//   const [taskInput, setTaskInput] = useState("");

//   const addTask = () => {
//     if (!taskInput.trim()) return;
//     setTasks(prev => [...prev, { text: taskInput, completed: false }]);
//     setTaskInput("");
//   };

//     const toggleTask = (index) => {
//     setTasks(prev => prev.map((task, i) => i === index ? { ...task, completed: !task.completed } : task));
//   };
// const [tasks, setTasks] = useState([]);
//   const { completed, incomplete } = tasks.reduce(
//   (a, b) => {
//     b.completed ? a.completed++ : a.incomplete++;
//     return a;
//   },
//   { completed: 0, incomplete: 0 }
// );

//   const Emoji = (completed) => (completed ? "😀" : "😞");
//   const [name, setName] = useState("");
// return (
//     <form>

//       <h2 className="title">To-Do List</h2>
//       <input
//         className="name_box"
//         placeholder="Your name"
//         value={name}
//         onChange={a => setName(a.target.value)}
//       />
//       <br /><br />
//       <input
//         className="task_box"
//         placeholder="Enter a task"
//         value={taskInput}
//         onChange={b => setTaskInput(b.target.value)}
//       />

//       <button
//         className="add_button"
//         type="button"
//         onClick={addTask}
//       > + </button>
//       <p>
//         Completed: {completed} / Incomplete: {incomplete}
//       </p>
//       {tasks.map((task, index) => (
//         <div className="example" key={index}>
//           <input
//             type="checkbox"
//             checked={task.completed}
//             onChange={() => toggleTask(index)}
//           />
//           <span>{Emoji(task.completed)}</span>
      
//           {task.text}
//         </div>
//       ))}

//       <br />
//       <Alert name={name} tasks={tasks} />
//     </form>
//   );
// }

// export default TodoList;


// function TodoList() {
//   useEffect(() => {
//   fetch("http://localhost:4000/todos")
//     .then(res => res.json())
//     .then(setTasks);
// }, []);

//   const [name, setName] = useState("");
//   const [taskInput, setTaskInput] = useState("");
//   const [tasks, setTasks] = useState([]);
//   const [popup, setpopup] = useState("");

//   const showpopup = (m) => {
//     setpopup(m);
//     setTimeout(() => setpopup(""), 1000);
//   };

//  const addTask = async () => {
//   if (!taskInput.trim()) return;

//   const res = await fetch("http://localhost:4000/todos", {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({ name, task: taskInput }),
//   });

//   const newTask = await res.json();
//   setTasks(prev => [newTask, ...prev]);
// };

//  const toggleTask = async (id) => {
//   const res = await fetch(`http://localhost:4000/todos/${id}`, {
//     method: "PUT",
//   });

//   const updated = await res.json();
//   setTasks(prev => prev.map(t => t.id === id ? updated : t));
// };


//   const deleteTask = async (id) => {
//   await fetch(`http://localhost:4000/todos/${id}`, {
//     method: "DELETE",
//   });

//   setTasks(prev => prev.filter(t => t.id !== id));
// };


//   const { completed, incomplete } = tasks.reduce(
//     (a, b) => {
//       b.completed ? a.completed++ : a.incomplete++;
//       return a;
//     },
//     { completed: 0, incomplete: 0 }
//   );

//   const Emoji = (completed) => (completed ? "😀" : "😞");

//   return (
//     <form>

//       {popup && <div className="popup">{popup}</div>}

//       <h2 className="title">To-Do List</h2>

//       <input
//         className="name_box"
//         placeholder="Your name"
//         value={name}
//         onChange={(e) => setName(e.target.value)}
//       />

//       <br /><br />

//       <input
//         className="task_box"
//         placeholder="Enter a task"
//         value={taskInput}
//         onChange={(e) => setTaskInput(e.target.value)}
//       />

//       <button
//         className="add_button"
//         type="button"
//         onClick={addTask}
//       >
//         +
//       </button>

//       <p>
//         Completed: {completed} / Incomplete: {incomplete}
//       </p>

//       {tasks.map((task) => (
//         <div className="example" key={task.id}>
//           <input
//             type="checkbox"
//             checked={task.completed}
//             onChange={() => toggleTask(task.id)}
//           />

//           <span >
//             {Emoji(task.completed)}
//           </span>

//           {task.task}

//           <button
//             type="button"
//             onClick={() => deleteTask(task.id)}
//           >
//             🗑️
//           </button>
//         </div>
//       ))}

//       <br />

//       <Alert name={name} tasks={tasks} />
//     </form>
//   );
// }

// export default TodoList;

import { useState, useEffect } from "react";
import Alert from "./components/alert";

function TodoList() {
  const [name, setName] = useState("");
  const [taskInput, setTaskInput] = useState("");
  const [tasks, setTasks] = useState([]);
  const [popup, setpopup] = useState("");

  useEffect(() => {
    fetch("http://localhost:4000/todos")
      .then(res => res.json())
      .then(setTasks);
  }, []);

  const showpopup = (a) => {
    setpopup(a);
    setTimeout(() => setpopup(""), 1000);
  };

  const addTask = async () => {
    if (!taskInput.trim()) return;
    const res = await fetch("http://localhost:4000/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, task: taskInput }),
    });

    const newTask = await res.json();
    setTasks(a => [newTask, ...a]);
    setTaskInput("");
    showpopup("Task added");
  };

  const toggleTask = async (id) => {
    const res = await fetch(`http://localhost:4000/todos/${id}`, {
      method: "PUT",
    });

    const updated = await res.json();
    setTasks(a => a.map(t => t.id === id ? updated : t));
    showpopup("Task updated");
  };

  const deleteTask = async (id) => {
    await fetch(`http://localhost:4000/todos/${id}`, {
      method: "DELETE",
    });

    setTasks(a => a.filter(t => t.id !== id));
    showpopup("Task removed");
  };

  const { completed, incomplete } = tasks.reduce(
    (a, b) => {
      b.completed ? a.completed++ : a.incomplete++;
      return a;
    },
    { completed: 0, incomplete: 0 }
  );

  const emoji = (completed) => (completed ? "😀" : "😞");

  return (
    <form>
      {popup && <div className="popup">{popup}</div>}

      <h2 className="title">To-Do List</h2>

      <input
        className="name_box"
        placeholder="Your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br/><br/>

      <input
        className="task_box"
        placeholder="Enter a task"
        value={taskInput}
        onChange={(e) => setTaskInput(e.target.value)}
      />

      <button
        className="add_button"
        type="button"
        onClick={addTask}
      >
        +
      </button>

      <p>
        Completed: {completed} / Incomplete: {incomplete}
      </p>

      {tasks.map(task => (
        <div className="example" key={task.id}>
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => toggleTask(task.id)}
          />

          <span>{emoji(task.completed)}</span>

          {task.task}

          <button
            type="button"
            onClick={() => deleteTask(task.id)}
          >
            🗑️
          </button>
        </div>
      ))}

      <Alert name={name} tasks={tasks} />
    </form>
  );
}

export default TodoList;
