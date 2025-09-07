import React from 'react';
import Todo from './Todo';

const TodoList = ({ filteredTasks, toggleComplete, deleteHandler, editTodo }) => {
  return (
    <div className="todo-list">
      {filteredTasks.map((task) => (
        <Todo
          key={task.id}
          id={task.id}
          title={task.title}
          complete={task.complete}
          toggleComplete={toggleComplete}
          deleteHandler={deleteHandler}
          editTodo={editTodo}
        />
      ))}
    </div>
  );
};

export default TodoList;
