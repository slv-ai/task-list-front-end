import {useState} from 'react';
import PropTypes from 'prop-types';

const kNewFormData ={
  title: '',
  description: 'Learn fundamentals',
  isComplete: false,
};

const NewTaskForm = ({onAddTask }) => {
  const [ taskData, setTaskData] = useState(kNewFormData);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!taskData.title) {return;}

    onAddTask(taskData);
    setTaskData(kNewFormData);
  };


  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor='title'>Task Title:</label>

      <input 
        id = "title"
        type = "text"
        value = {taskData.title}
        onChange={event => setTaskData({
          ...taskData, 
          title: event.target.value})}
      />

      <button type ="submit">Add Task</button>
    </form>
  );
};

NewTaskForm.propTypes = {
  onAddTask: PropTypes.func.isRequired
};
export default NewTaskForm;