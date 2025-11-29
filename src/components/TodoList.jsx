import React from 'react';
import TodoItem from './TodoItem';

export default function TodoList({ todos }) {
  if (!todos || todos.length === 0) return <p>No todos yet.</p>;
  return (
    <ul className="space-y-2">
      {todos.map(t => <TodoItem key={t.id} todo={t} />)}
    </ul>
  );
}
