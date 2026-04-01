
import TodoItem from "./TodoItem";
import { useTodos } from "../hooks/useTodos";

const TodoList = () => {
  const { todos, addTodoAtStart } = useTodos();

  return (
    <div>
      <h2>Todo List</h2>

      <button onClick={addTodoAtStart}>
        Add Todo at Start
      </button>

      <ul>
        {todos.map((todo) => (
          <TodoItem key={todo.id} task={todo.task} />
        ))}
      </ul>
    </div>
  );
};

export default TodoList;