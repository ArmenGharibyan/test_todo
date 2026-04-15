import { useRef, useState } from "react";

const App = () => {
  const todoRef = useRef();
  const [todos, setTodos] = useState([]);

  function addTodo() {
    setTodos([
      ...todos,
      {
        id: crypto.randomUUID(),
        text: todoRef.current.value,
        checked: false,
      },
    ]);
  }

  return (
    <div>
      <input ref={todoRef} type="text" />
      <button onClick={addTodo}>+</button>
      <div>
        {Array.isArray(todos) && todos.length > 0
          ? todos.map((todo) => {
              return (
                <div key={todo.id}>
                  <input type="checkbox" />
                  <span>{todo.text}</span>
                  <button>delete</button>
                  <button>edit</button>
                </div>
              );
            })
          : null}
      </div>
    </div>
  );
};

export default App;
