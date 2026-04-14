import React, { useEffect, useState } from "react";
import TodoList from "./TodoList"; // Import TodoList component

const App = () => {
  const [todos, setTodos] = useState([]);
  const [newTask, setNewTask] = useState(""); // New task input
  const [loading, setLoading] = useState(true);

  // Fetch todos from backend
  const fetchTodos = () => {
    fetch("http://localhost:5000/api/todos")
      .then((response) => response.json())
      .then((data) => {
        setTodos(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching todos:", error);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // Create a new todo
  const handleCreate = () => {
    if (newTask.trim() === "") return; // Do not allow empty tasks

    fetch("http://localhost:5000/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ task: newTask }),
    })
      .then((response) => response.json())
      .then((data) => {
        setTodos((prevTodos) => [...prevTodos, data]); // Add new todo
        setNewTask(""); // Clear input
      })
      .catch((error) => console.error("Error creating todo:", error));
  };

  const handleEdit = (todo) => {
    console.log("Edit Todo:", todo);
  };

  const handleDelete = (id) => {
    console.log("Delete Todo:", id);
  };

  return (
    <div className="container">
      <h1>My Todo App</h1>

      {/* Create Todo Form */}
      <div className="todo-form">
        <input
          type="text"
          placeholder="Enter a new task..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button onClick={handleCreate}>Create</button>
      </div>

      {/* Todo List */}
      {loading ? (
        <p>Loading...</p>
      ) : (
        <TodoList todos={todos} onEdit={handleEdit} onDelete={handleDelete} />
      )}
    </div>
  );
};

export default App;
