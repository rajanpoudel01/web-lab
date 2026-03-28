import React, { useState } from "react";
import Todo from "./Todo";

function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  // Create
  const addTodo = () => {
    if (text === "") return;
    setTodos([...todos, { id: Date.now(), text }]);
    setText("");
  };

  // Delete
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  // Update
  const updateTodo = (id) => {
    const newText = prompt("Edit todo:");
    if (!newText) return;

    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, text: newText } : todo
      )
    );
  };

  return (
    <div>
      <h2>Todo App (CRUD)</h2>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter todo"
      />
      <button onClick={addTodo}>Add</button>

      <Todo todos={todos} deleteTodo={deleteTodo} updateTodo={updateTodo} />
    </div>
  );
}

export default App;