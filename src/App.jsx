import React, { useState } from 'react';
import AddTodo from './components/AddTodo';
import TodoList from './components/TodoList';
import './App.css';

const App = () => {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'HTML', complete: false },
    { id: 2, title: 'CSS', complete: false },
    { id: 3, title: 'JavaScript', complete: false },
  ]);

  const [filter, setFilter] = useState('all');

  const addTodo = (title) => {
    const newTask = {
      id: Date.now(),
      title,
      complete: false,
    };
    setTasks((prev) => [...prev, newTask]);
  };

  const deleteHandler = (id) => {setTasks((prev) => prev.filter((task) => task.id !== id));};

  const toggleComplete = (id) => {setTasks((prev) => prev.map((task) => task.id === id ? { ...task, complete: !task.complete } : task));};

  const editTodo = (id, newTitle) => {setTasks((prev) => prev.map((task) => (task.id === id ? { ...task, title: newTitle } : task)));};

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'complete') return task.complete;
    if (filter === 'incomplete') return !task.complete;
    return true;
  });

  return (
    <div className="app-container">
      <h1 className="app-title">📝 Todo App</h1>

      <div className="top-controls">
        <AddTodo addTodo={addTodo} />
        <select
          className="filter-select"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All</option>
          <option value="complete">Completed</option>
          <option value="incomplete">Incomplete</option>
        </select>
      </div>

      <TodoList filteredTasks={filteredTasks} toggleComplete={toggleComplete} deleteHandler={deleteHandler} editTodo={editTodo}/>
    </div>
  );
};

export default App;
