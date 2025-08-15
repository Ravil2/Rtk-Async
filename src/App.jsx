import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addTodo, completeTodo, deleteTodo } from './store/todoSlice'

export default function App() {
  const [taskText, setTaskText] = useState('')
  const dispatch = useDispatch()
  const tasks = useSelector((state) => state.todos.todos)

  const inputHandler = (e) => {
    setTaskText(e.target.value)
  }

  const addTask = () => {
    dispatch(addTodo({ text: taskText }))
    setTaskText('')
  }

  const deleteTodoHandler = (id) => {
    dispatch(deleteTodo(id))
  }

  const completedTodoHandler = (id) => {
    dispatch(completeTodo(id))
  }

  return (
    <div>
      <label>
        <input value={taskText} onChange={inputHandler} type="text" />
        <button onClick={addTask}>Добавить задачу</button>
      </label>

      <div>
        <ul>
          {tasks.map((task) => (
            <li key={task.id}>
              {task.text}
              <button onClick={() => completedTodoHandler(task.id)}>
                {`${task.completed ? 'Complete' : 'No complete'}`}
              </button>
              <button onClick={() => deleteTodoHandler(task.id)}>Delete</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
