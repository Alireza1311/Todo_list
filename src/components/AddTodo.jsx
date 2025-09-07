import React, { useState } from 'react';
import { BiSolidPlusSquare } from 'react-icons/bi';

const AddTodo = ({ addTodo }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() === '') return;
    addTodo(input);
    setInput('');
  };

  return (
    <form onSubmit={handleSubmit} className="add-todo-form">
      <input type="text" className="add-todo-input" placeholder="Add a new todo..." value={input} onChange={(e) => setInput(e.target.value)} />
      <button type="submit" className="add-todo-button">
        <BiSolidPlusSquare />
      </button>
    </form>
  );
};

export default AddTodo;
