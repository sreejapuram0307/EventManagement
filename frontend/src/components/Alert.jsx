import React from 'react';

// Reusable alert banner for success/error messages
export default function Alert({ type = 'error', message }) {
  if (!message) return null;
  const styles = {
    error: 'bg-red-50 border-red-400 text-red-700',
    success: 'bg-green-50 border-green-400 text-green-700',
  };
  return (
    <div className={`border-l-4 p-4 rounded-md text-sm ${styles[type]}`}>
      {message}
    </div>
  );
}
