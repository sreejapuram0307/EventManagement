import React from 'react';

export default function Spinner() {
  return (
    <div className="flex flex-col justify-center items-center py-20 gap-3">
      <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
      <p className="text-sm text-gray-400">Loading...</p>
    </div>
  );
}
