import { useState } from "react";

export const useTodos = () => {
  const [todos, setTodos] = useState([
    { id: 1, task: "Learn React" },
    { id: 2, task: "Build Project" },
    { id: 3, task: "Apply for Jobs" }
  ]);

  const addTodoAtStart = () => {
    const newTodo = {
      id: Date.now(),
      task: "New Task at Start"
    };

    setTodos((prev) => [newTodo, ...prev]);
  };

  return {
    todos,
    addTodoAtStart
  };
};