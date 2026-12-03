import TaskList from './components/TaskList.jsx';
import './App.css';
import { useState, useEffect } from 'react';
import axios from 'axios';

const kbaseURL = import.meta.env.VITE_BASE_URL;

const TASKS = [
  {
    id: 1,
    title: 'Mow the lawn',
    isComplete: false,
  },
  {
    id: 2,
    title: 'Cook Pasta',
    isComplete: true,
  },
];

// API call to get all tasks
const getAllTasksAPI = () => {
  return axios.get(`${kbaseURL}/tasks`)
    .then(response => response.data);
};

// convert from API format to our format
const convertFromAPI = apiTask => {
  const newTask = {
    ...apiTask,
    isComplete : apiTask.is_complete
  };
  delete newTask.is_complete;
  return newTask;
};


const App = () => {
  // wave 3
  const [tasks, settasks] = useState(TASKS);
  // wave 4


  useEffect(() => {
    getAllTasksAPI().then(data => settasks(data));
  }, []);


// toggle complete feature
  const updateTask = (id) => {
    settasks(tasks => tasks.map(task => {
      if (task.id === id){
        return {... task, isComplete : !task.isComplete };
      } else {
        return task;
      }
    }));
  };

  // delete feature
  const deleteTask = (id) => {
    settasks(tasks => tasks.filter(task => {
      return task.id !== id;
    }));
  };
  return (
    <div className="App">
      <header className="App-header">
        <h1>Ada&apos;s Task List</h1>
      </header>
      <main>
        <div>
          <TaskList 
            tasks={tasks}
            //passed down the functions to the TaskList component
            onToggle={updateTask} 
            onDelete={deleteTask}
          /></div>
      </main>
    </div>
  );
};
export default App;
