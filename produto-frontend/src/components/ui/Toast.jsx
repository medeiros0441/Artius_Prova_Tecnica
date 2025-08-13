import React, { useEffect, useState } from "react";
import { X } from "lucide-react";

export default function Toast({ message, type = "success", duration = 3000, onClose }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(() => onClose(), 300); // aguarda animação
    }, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const bgColor =
    type === "success"
      ? "bg-green-500"
      : type === "error"
      ? "bg-red-500"
      : "bg-blue-500";

  return (
    <div
      className={`transform transition-all duration-300 ease-out ${
        visible ? "translate-x-0 opacity-100" : "translate-x-20 opacity-0"
      } ${bgColor} text-white px-4 py-3 rounded shadow-lg flex items-center justify-between min-w-[250px]`}
    >
      <span>{message}</span>
      <button
        onClick={() => setVisible(false)}
        className="ml-4 hover:text-gray-200 transition-colors"
      >
        <X size={16} />
      </button>
    </div>
  );
}
