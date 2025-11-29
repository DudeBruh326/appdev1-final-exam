import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTodos } from '../features/todos/todosSlice';
import AddTodoForm from '../components/AddTodoForm';
import TodoList from '../components/TodoList';

export default function Todos() {
  const dispatch = useDispatch();
  const { items, loading } = useSelector(state => state.todos);

  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Todos</h1>
      <AddTodoForm />
      {loading && <p>Loading...</p>}
      <TodoList todos={items} />
    </div>
  );
}
