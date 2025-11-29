import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Welcome — AppDev1 Final Exam</h1>
      <p className="mb-4">This is a React + Redux Toolkit Todo app using JSONPlaceholder.</p>
      <div>
        <Link to="/login" className="mr-4">Login</Link>
        <Link to="/todos">Go to Todos</Link>
      </div>
    </div>
  );
}
