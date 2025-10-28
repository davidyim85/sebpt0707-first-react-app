

const App = () => {

  const todo = { text: 'laundry', done: true };
  const todos = [
    { text: 'Learn JavaScript', done: true },
    { text: 'Learn JSX', done: false },
    { text: 'Learn HTML', done: true },
    { text: 'Learn CSS', done: true },
    { text: 'Master React', done: false },
  ];


  return (
    <>
      <h1 >Hello World!</h1>
      <h2>David</h2>
      <p>{todo.done ? `task completed - ${todo.text}` : todo.text}</p>


      <h2>Looping with JSX</h2>
      <ul>
        {todos.map((todo, index) => {
          return <li key={index}>{todo.text}</li>
        })}
      </ul>


      <h2>Looping and Conditional Rendering</h2>
      <ul>
        {todos.map((todo, index) => {
          return <li key={index}>
            {todo.done ? `task completed - ${todo.text}` : todo.text}
          </li>
        })}
      </ul>
    </>
  )
}

export default App
