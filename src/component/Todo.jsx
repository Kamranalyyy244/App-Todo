import React, { useEffect, useState } from 'react'

const Todo = () => {

  const [showInput, setShowInput] = useState(false);
  const [title, setTilte] = useState("");
  const [desc, setDesc] = useState("");
  const [due, setDue] = useState("");
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("todos");
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  useEffect(()=>{
    const storedTodos = localStorage.getItem("todos");
    if(storedTodos){
      setTodos(JSON.parse(storedTodos))
    }
  },[]);


  useEffect(()=> {
    localStorage.setItem("todos",JSON.stringify(todos))
  },[todos])

  const addTodo = () => {
    if (!title || !desc || !due)
      return;
    setTodos([...todos, { title, desc, due }]);
    setTilte("");
    setDesc("");
    setDue("");
    setShowInput(false);
  }


  return (
    <>
      {/* tittle */}

      <div className='p-4 max-w-5xl mx-auto mt-11'>
        <div className='flex justify-between  ' >
          <h1 className='text-3xl font-bold'>TODO LIST</h1>
          <button onClick={() => setShowInput(true)} className='bg-sky-500 hover:bg-sky-700 cursor-pointer rounded-3xl text-white text-xl h-10 w-25' >Add + </button>
        </div>

        {/* headings */}

            <div className="hidden md:flex border border-gray-300 rounded-md overflow-hidden mt-6 text-lg font-semibold">
              <h1 className="flex-1 border-r border-gray-300 p-2 bg-gray-100 text-center">Title</h1>
              <h1 className="flex-1 border-r border-gray-300 p-2 bg-gray-100 text-center">Description</h1>
              <h1 className="w-40 p-2 bg-gray-100 text-center">Due Date</h1>
            </div>


        {/* Todo List */}


      {todos.length > 0 ? (
        todos.map((todo, index) => (
          <div
            key={index}
            className="flex flex-col md:flex-row border border-gray-300 md:border-t-0 rounded-md md:rounded-none mt-4 md:mt-0"
          >
            <div className="md:flex-1 md:border-r border-gray-300 p-2 text-center">
              <span className="md:hidden font-semibold">Title: </span>
              {todo.title}
            </div>
            <div className="md:flex-1 md:border-r border-gray-300 p-2 text-center">
              <span className="md:hidden font-semibold">Description: </span>
              {todo.desc}
            </div>
            <div className="md:w-40 p-2 text-center">
              <span className="md:hidden font-semibold">Due Date: </span>
              {todo.due}
            </div>
          </div>
        ))
      ) : (
        <p className="mt-4 text-gray-500">No todos yet. Add one!</p>
      )}

      {/* Popup Modal */}
      {showInput && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center p-4">
          <div className="bg-white p-6 rounded shadow-lg w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Add New Todo</h2>
            <input
              type="text"
              placeholder="Title"
              value={title}
              onChange={(e) => setTilte(e.target.value)}
              className="w-full border p-2 mb-2 rounded"
            />
            <input
              type="text"
              placeholder="Description"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              className="w-full border p-2 mb-2 rounded"
            />
            <input
              type="date"
              value={due}
              onChange={(e) => setDue(e.target.value)}
              className="w-full border p-2 mb-4 rounded"
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowInput(false)}
                className="px-4 py-2 border rounded hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={addTodo}
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
              >
                Add
              </button>
            </div>
          </div>
        </div>
      )}

      </div>
    </>
  )
}

export default Todo