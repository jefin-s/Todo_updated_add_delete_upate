import React, { useState } from "react";

const TodoUi = () => {
  const [todos, settodos] = useState([]);
  const [todo, settodo] = useState("");
  const [isEditing, setIsediting] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(null);
  const [updatedtask, setUpdatedtask] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const addtodo = () => {
    if (todo.trim() === "") return;
    settodos([...todos, todo]);
    settodo("");
  };

  const removeitem = (index) => {
    const deleteditem = todos.filter((_, v) => v !== index);
    settodos(deleteditem);
    localStorage.setItem("deleteditem", JSON.stringify(deleteditem));
  };

  const startediting = (index) => {
    setIsediting(true);
    setCurrentIndex(index);
    setUpdatedtask(todos[index]);
  };

  const savetodo = () => {
    const updatedList = [...todos];
    updatedList[currentIndex] = updatedtask;
    settodos(updatedList);
    setIsediting(false);
    setCurrentIndex(null);
    setUpdatedtask("");
  };

  return (
    <div className="min-h-screen flex flex-col items-center bg-gray-100 p-6">

      {/* Search bar */}
      <input
        type="text"
        placeholder="Search todos..."
        className="w-full max-w-xl p-3 border rounded-lg shadow-sm outline-none focus:ring-2 focus:ring-blue-500 mb-4"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />

      {/* Add Todo */}
      {!isEditing && (
        <div className="flex gap-3 w-full max-w-xl mb-6">
          <input
            type="text"
            className="flex-1 p-3 border rounded-lg shadow-sm outline-none focus:ring-2 focus:ring-green-500"
            placeholder="Add new todo..."
            onChange={(e) => settodo(e.target.value)}
            value={todo}
          />
          <button
            onClick={addtodo}
            className="px-5 py-3 bg-green-600 text-white rounded-lg shadow hover:bg-green-700"
          >
            Add
          </button>
        </div>
      )}

      {/* Todo List */}
      <ul className="w-full max-w-xl space-y-4">
        {todos
          .filter((item) =>
            item.toLowerCase().includes(searchQuery.toLowerCase())
          )
          .map((item, index) => (
            <li key={index} className="bg-white p-4 rounded-xl shadow flex justify-between items-center">

              {/* Editing mode */}
              {isEditing && currentIndex === index ? (
                <div className="w-full flex gap-3">
                  <input
                    type="text"
                    value={updatedtask}
                    onChange={(e) => setUpdatedtask(e.target.value)}
                    className="flex-1 p-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                  />

                  <button
                    onClick={savetodo}
                    className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    Save
                  </button>
                </div>
              ) : (
                <div className="w-full flex justify-between">
                  <span className="text-lg font-medium">{item}</span>

                  <div className="flex gap-2">
                    <button
                      onClick={() => startediting(index)}
                      className="px-3 py-1 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => removeitem(index)}
                      className="px-3 py-1 bg-red-600 text-white rounded-lg hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              )}
            </li>
          ))}
      </ul>
    </div>
  );
};

export default TodoUi;
