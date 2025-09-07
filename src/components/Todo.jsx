import React, { useState } from 'react';
import { FaTrashAlt, FaEdit, FaSave, FaTimes } from 'react-icons/fa';
import { TiTick } from 'react-icons/ti';
import Tooltip from './Tooltip';

const Todo = ({ id, title, complete, toggleComplete, deleteHandler, editTodo }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(title);

  const saveEdit = () => {
    if (!editText.trim()) return;
    editTodo(id, editText);
    setIsEditing(false);
  };

  const cancelEdit = () => {
    setEditText(title);
    setIsEditing(false);
  };

  return (
    <div className={`todo-item ${complete ? 'completed' : ''}`}>
      {isEditing ? (
        <>
          <textarea
            className="todo-edit-input"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                saveEdit();
              }
              if (e.key === 'Escape') cancelEdit();
            }}
            autoFocus
          />
          <div className="actions">
            <Tooltip text='save'>
              <button className="btn btn-save" onClick={saveEdit}><FaSave /></button>
            </Tooltip>
            <Tooltip text='cancel'>
              <button className="btn btn-cancel" onClick={cancelEdit}><FaTimes /></button>
            </Tooltip>
          </div>
        </>
      ) : (
        <>
          <span className="todo-title">{title}</span>
          <div className="actions">
            <Tooltip text={complete ? 'incomplete' : 'complete'}>
              <button className="btn btn-complete" onClick={() => toggleComplete(id)}><TiTick /></button>
            </Tooltip>
            <Tooltip text='edit'>
              <button className="btn btn-edit" onClick={() => setIsEditing(true)}><FaEdit /></button>
            </Tooltip>
            <Tooltip text='delete'>
              <button className="btn btn-delete" onClick={() => deleteHandler(id)}><FaTrashAlt /></button>
            </Tooltip>
          </div>
        </>
      )}
    </div>
  );
};

export default Todo;
