import { useState } from 'react'
import Navbar from './components/Navbar'
import { v4 as uuidv4 } from 'uuid';

function App() {
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])

  const handleEdit = (e, id) => {
    let t = todos.filter(i => i.id === id)
    setTodo(t[0].todo)
    let newTodos = todos.filter(item => item.id !== id)
    setTodos(newTodos)
  }

  const handleDelete = (e, id) => {
    let newTodos = todos.filter(item => item.id !== id)
    setTodos(newTodos)
  }

  const handleChange = (e) => {
    setTodo(e.target.value)
  }

  const handleAdd = () => {
    if (todo.trim() === "") return;
    setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }])
    setTodo("")
  }

  const handleCheckbox = (e) => {
    let id = e.target.name
    let index = todos.findIndex(item => item.id === id)
    let newTodos = [...todos]
    newTodos[index].isCompleted = !newTodos[index].isCompleted
    setTodos(newTodos)
  }

  return (
    <>
      <Navbar />
      <div className="container mx-auto max-w-3xl my-10 rounded-2xl bg-gradient-to-br from-[rgb(7,27,10)] to-[rgb(14,60,25)] shadow-2xl p-6 text-white min-h-screen transition-all duration-300">
        
        {/* Add Todo Section */}
        <div className="addTodo my-6 flex flex-col sm:flex-row items-center sm:justify-between gap-4">
          <h2 className='text-2xl font-bold w-full sm:w-auto text-center sm:text-left tracking-wide'>
            ✍️ Add Your Todo
          </h2>
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
            <input
              type="text"
              onChange={handleChange}
              value={todo}
              placeholder="What do you need to do?"
              className="w-full sm:w-80 h-12 bg-white rounded-xl border border-green-800 outline-none px-4 text-black focus:ring-2 focus:ring-green-600 transition-all duration-300 shadow-sm"
            />
            <button
              onClick={handleAdd}
              className='bg-green-700 hover:bg-green-500 text-white hover:text-black text-sm font-semibold tracking-wide transition-all duration-300 px-6 py-2 rounded-lg shadow-md active:scale-95'>
              Add Task
            </button>
          </div>
        </div>

        {/* Todos List */}
        <h2 className='text-xl font-semibold mt-8 mb-4 border-b border-green-700 pb-2 text-center sm:text-left'>
           Your Todos
        </h2>

        <div className="todos">
          {todos.length === 0 && (
            <div className='text-2xl font-bold my-16 text-center text-gray-300'>
              No Todos Yet — Add One Above 
            </div>
          )}

          {todos.map(item => (
            <div
              key={item.id}
              className="todo flex flex-col sm:flex-row sm:justify-between sm:items-center w-full my-3 bg-[rgba(255,255,255,0.08)] backdrop-blur-sm rounded-xl p-4 border border-[rgba(255,255,255,0.1)] shadow-md hover:shadow-lg transition-all duration-300 hover:scale-[1.02]">
              
              {/* Left Side */}
              <div className='flex items-center gap-4'>
                <input
                  name={item.id}
                  onChange={handleCheckbox}
                  type="checkbox"
                  checked={item.isCompleted}
                  className="w-5 h-5 accent-green-500 cursor-pointer"
                />
                <div
                  className={`${item.isCompleted ? "line-through text-gray-400" : "text-white"} text-lg transition-all duration-300`}>
                  {item.todo}
                </div>
              </div>

              {/* Right Side Buttons */}
              <div className="buttons flex justify-end mt-3 sm:mt-0">
                <button
                  onClick={(e) => handleEdit(e, item.id)}
                  className="bg-blue-700 text-white hover:bg-blue-400 hover:text-black text-xs sm:text-sm font-semibold transition-all duration-300 p-2 px-4 rounded-md mx-1 shadow-sm active:scale-95">
                  Edit
                </button>
                <button
                  onClick={(e) => handleDelete(e, item.id)}
                  className="bg-red-700 text-white hover:bg-red-400 hover:text-black text-xs sm:text-sm font-semibold transition-all duration-300 p-2 px-4 rounded-md mx-1 shadow-sm active:scale-95">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default App
