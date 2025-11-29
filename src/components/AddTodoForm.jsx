import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { createTodo } from '../features/todos/todosSlice';

export default function AddTodoForm() {
  const [title, setTitle] = useState('');
  const dispatch = useDispatch();

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    dispatch(createTodo({ title: title.trim(), completed: false, userId: 1 }));
    setTitle('');
  };

  return (
    <form onSubmit={handleAdd} className="mb-4">
      <input value={title} onChange={e => setTitle(e.target.value)} className="border p-2 mr-2" placeholder="Add todo"/>
      <button className="px-3 py-2 bg-green-600 text-white rounded">Add</button>
    </form>
  );
}
