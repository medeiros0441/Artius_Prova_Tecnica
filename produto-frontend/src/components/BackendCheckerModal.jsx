import React, {   useState  } from "react";


export default function BackendCheckerModal({ onRetry }) {
  const [loading, setLoading] = useState(false);

  const handleRetry = async () => {
    setLoading(true);
    await onRetry();
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-blue-50 rounded-lg shadow-lg p-6 max-w-md w-full text-center border border-blue-200">
        <h2 className="text-2xl font-bold text-red-600 mb-4">
          Backend indisponível
        </h2>
        <p className="mb-6 text-blue-900">
          Não foi possível conectar com o servidor. Verifique sua conexão ou tente novamente.
        </p>
        <button
          onClick={handleRetry}
          className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded flex items-center justify-center mx-auto transition-colors"
        >
          {loading ? "Carregando..." : "Tentar novamente"}
        </button>
      </div>
    </div>
  );
}