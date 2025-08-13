import React from "react";

export default function Modal({ isOpen, title, children, onClose, onConfirm }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-md p-6 border border-blue-200">
        <h2 className="text-xl font-bold mb-4 text-blue-900">{title}</h2>
        <div className="mb-4">{children}</div>
       <div className="flex justify-between">
  <button
    onClick={onClose}
    className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded transition-colors"
  >
    Cancelar
  </button>
  {onConfirm && (
    <button
      onClick={onConfirm}
      className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded transition-colors"
    >
      Confirmar
    </button>
  )}
</div>
      </div>
    </div>
  );
}
