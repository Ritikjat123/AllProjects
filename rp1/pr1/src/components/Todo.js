import React, { useState } from 'react';

function Todo() {
  const [task, setTask] = useState("");
  const [data, setData] = useState([]);
  const [editIndex, setEditIndex] = useState(null); // track which task to edit

  function addItems() {
    if (task.trim() === "") return;

    if (editIndex !== null) {
      // update existing task
      const updatedData = [...data];
      updatedData[editIndex] = task;
      setData(updatedData);
      setEditIndex(null); // reset edit mode
    } else {
      // add new task
      setData([...data, task]);
    }
    setTask(""); // clear input field
  }

  function deletebtn(indexToDelete) {
    const newtask = data.filter((_, index) => index !== indexToDelete);
    setData(newtask);
  }

  function editTask(indexEdit) {
    setTask(data[indexEdit]);  // populate input with task
    setEditIndex(indexEdit);   // track which task to edit
  }

  function clearAll() {
    setData([]);
    setTask("");
    setEditIndex(null);
  }

  return (
    <div>
      <h2>Todo List</h2>
      <form onSubmit={(e) => e.preventDefault()}>
        <input 
          type="text" 
          value={task} 
          onChange={(e) => setTask(e.target.value)} 
        />
        <button onClick={addItems}>{editIndex !== null ? "Update" : "Add Item"}</button>
        <button onClick={clearAll}>Clear All</button>
      </form>

      <ul>
        {data.map((item, index) => (
          <li key={index}>
            {item} 
            <button onClick={() => deletebtn(index)}>Delete</button>
            <button onClick={() => editTask(index)}>Edit</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Todo;
