import React from "react";
import { Loader2 } from "lucide-react"; // ícone de loader animado

export default function Load({ size = 24, text = "Carregando..." }) {
  return (
    <div className="flex flex-col mt-6 pt-6  items-center justify-center h-full">
      <Loader2 className="animate-spin text-blue-500" size={size} />
      {text && <p className="mt-2 text-gray-700">{text}</p>}
    </div>
  );
}
