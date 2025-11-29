import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { editTodo, removeTodo } from '../features/todos/todosSlice';

export default function TodoItem({ todo }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(todo.title);
  const dispatch = useDispatch();

  const toggleComplete = () => {
    dispatch(editTodo({ ...todo, completed: !todo.completed }));
  };

  const save = () => {
    dispatch(editTodo({ ...todo, title }));
    setEditing(false);
  };

  const remove = () => {
    dispatch(removeTodo(todo.id));
  };

  return (
    <li className="flex items-center justify-between border p-2 rounded">
      <div className="flex items-center space-x-3">
        <input type="checkbox" checked={todo.completed} onChange={toggleComplete} />
        {editing ? (
          <input value={title} onChange={e => setTitle(e.target.value)} className="border p-1" />
        ) : (
          <span style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>{todo.title}</span>
        )}
      </div>
      <div className="space-x-2">
        {editing ? (
          <>
            <button onClick={save} className="px-2 py-1 bg-blue-600 text-white rounded">Save</button>
            <button onClick={() => setEditing(false)} className="px-2 py-1 border rounded">Cancel</button>
          </>
        ) : (
          <>
            <button onClick={() => setEditing(true)} className="px-2 py-1 border rounded">Edit</button>
            <button onClick={remove} className="px-2 py-1 bg-red-600 text-white rounded">Delete</button>
          </>
        )}
      </div>
    </li>
  );
}
