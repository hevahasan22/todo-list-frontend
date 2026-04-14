import React from "react";

const TodoList = ({ todos, onEdit, onDelete }) => {
  return (
    <div className="todo-list">
      {todos.map((todo) => (
        <div key={todo.id} className="todo-item">
          <div>
            <h3 className={todo.completed ? "completed" : ""}>{todo.task}</h3>
            <p>Created at: {new Date(todo.created_at).toLocaleString()}</p>
          </div>
          <div className="actions">
            <button onClick={() => onEdit(todo)} className="edit">Edit</button>
            <button onClick={() => onDelete(todo.id)} className="delete">Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TodoList;
