import TaskList from './components/TaskList.jsx';
import './App.css';
import { useState, useEffect } from 'react';
import axios from 'axios';
import NewTaskForm from './components/NewTaskForm.jsx';

const kbaseURL = import.meta.env.VITE_BASE_URL;

// const TASKS = [
//   {
//     id: 1,
//     title: 'Mow the lawn',
//     isComplete: false,
//   },
//   {
//     id: 2,
//     title: 'Cook Pasta',
//     isComplete: true,
//   },
// ];

// API call to get all tasks
const getAllTasksAPI = () => {
  return axios.get(`${kbaseURL}/tasks`)
    .then(response => response.data);
};

const toggleAPI = (id, markComplete) => { 
  const endPoint = markComplete ? 'mark_complete' : 'mark_incomplete'
  return axios.patch(`${kbaseURL}/tasks/${id}/${endPoint}`);
}

const deleteAPI = (id) => { 
  return axios.delete(`${kbaseURL}/tasks/${id}`);
}

const createTaskAPI = (data) => {
  return axios.post(`${kbaseURL}/tasks`,data)
    .then((result) => {
      return convertFromAPI(result.data);
  });
}

// // convert from API format to our format
const convertFromAPI = apiTask => {
  const newTask = {
    ...apiTask,
    isComplete : apiTask.is_complete
  };
  delete newTask.is_complete;
  return newTask;
};

const App = () => {
  const [tasks, settasks] = useState([]);
  useEffect(() => {
    getAllTasks();
  }, []);

  const getAllTasks = () => {
    return getAllTasksAPI()
      .then((tasks) => {
        const convertedTasks = tasks.map(convertFromAPI);
        settasks(convertedTasks);
      })
      .catch(err => {
        console.log('error getting tasks', err);
      });
  };

// toggle complete feature
  const updateTask = (id) => {
    const task = tasks.find(task => task.id === id);
    const markComplete = !task.isComplete;

    return toggleAPI(id,markComplete)
      .then(() => {
        settasks(tasks => {
          return tasks.map(task => {
            if (task.id === id){
              return {... task, isComplete : markComplete };
            }
            return task ;
          });
        });
      })
      .catch(err => {
        console.log('error updating task :', err);
      });
  };

  // delete feature
  const deleteTask = (id) => {
    return deleteAPI(id)
      .then(() => {
        settasks(tasks => {
          return tasks.filter(task => task.id !== id);
        })
      })
      .catch(err => {
        console.log('error deleting task',err);
      });
  };
// add task feature

  const handleNewTask =(data) => {
    createTaskAPI(data)
      .then(newData => {
        settasks(oldData => [...oldData,newData]);
      })
      .catch(err => {
        console.log('error adding task',err);
      });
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
          />
          <NewTaskForm
            onAddTask={handleNewTask}
          />
        </div>
      </main>
    </div>
  );
};
export default App;
