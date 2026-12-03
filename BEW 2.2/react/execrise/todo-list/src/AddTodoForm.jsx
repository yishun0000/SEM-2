import { useState } from "react";
import Editor from "react-simple-wysiwyg";

// Step 4 -> jump back to App.jsx
export default function AddTodoForm({ addNewTodo }) {
  const [newTodo, setNewTodo] = useState("");
  const [html, setHtml] = useState("my <b>HTML</b>");

  function onChange(e) {
    setHtml(e.target.value);
  }

  // Step 2
  const handleAddButtonClick = (e) => {
    e.preventDefault();
    const newTodoObject = {
      label: newTodo,
      isCompleted: false,
    };
    // Step 3
    addNewTodo(newTodoObject);
    setNewTodo("");
  };
  return (
    <div className="mt-4">
      <form className="d-flex justify-content-between align-items-center">
        <input
          type="text"
          className="form-control"
          placeholder="Add new item..."
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          required
        />
        <button
          className="btn btn-primary btn-sm rounded ms-2"
          onClick={handleAddButtonClick} // Step 1
        >
          Add
        </button>
      </form>
      <Editor value={html} onChange={onChange} />
    </div>
  );
}
