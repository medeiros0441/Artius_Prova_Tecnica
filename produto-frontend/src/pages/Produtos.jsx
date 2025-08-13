import React, { useState, useEffect } from "react";
import { Plus, Edit, Trash } from "lucide-react";
import { useToast } from "../components/ui/ToastProvider";
import Modal from "../components/ui/Modal";
import api from "../utils/api";  
import Load from "../components/ui/Load";

export default function Produtos() {
  const { addToast } = useToast();
  const [produtos, setProdutos] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState(""); 
  const [currentProduto, setCurrentProduto] = useState(null);
  const [formData, setFormData] = useState({ nome: "", preco: "", categoria: "" });
  const [loading, setLoading] = useState(true);

  // Função utilitária para garantir load mínimo de 3s
  const withMinimumLoad = async (fn) => {
    setLoading(true);
    const MIN_DELAY = 3000;
    const start = Date.now();
    try {
      await fn();
    } finally {
      const elapsed = Date.now() - start;
      const remaining = MIN_DELAY - elapsed;
      if (remaining > 0) await new Promise(res => setTimeout(res, remaining));
      setLoading(false);
    }
  };

  const fetchProdutos = async () => {
    await withMinimumLoad(async () => {
      try {
        const res = await api.get("/Produto");
        setProdutos(Array.isArray(res.data.data) ? res.data.data : []);
      } catch (error) {
        addToast({ message: "Erro ao buscar produtos", type: "error" });
        console.error(error);
      }
    });
  };

  useEffect(() => {
    fetchProdutos();
  }, []);

  const handleOpenCadastrar = () => {
    setFormData({ nome: "", preco: "", categoria: "" });
    setModalType("cadastrar");
    setIsModalOpen(true);
  };

  const handleOpenExcluir = (produto) => {
    setCurrentProduto(produto);
    setModalType("excluir");
    setIsModalOpen(true);
  };

  const handleCadastrar = async () => {
    await withMinimumLoad(async () => {
      try {
        await api.post("/Produto", formData);
        addToast({ message: "Produto cadastrado com sucesso!", type: "success" });
        fetchProdutos();
        setIsModalOpen(false);
      } catch (error) {
        addToast({ message: "Erro ao cadastrar produto", type: "error" });
        console.error(error);
      }
    });
  };

  const handleExcluir = async () => {
    await withMinimumLoad(async () => {
      try {
        await api.delete(`/Produto/${currentProduto.id}`);
        addToast({ message: "Produto excluído com sucesso!", type: "success" });
        fetchProdutos();
        setIsModalOpen(false);
      } catch (error) {
        addToast({ message: "Erro ao excluir produto", type: "error" });
        console.error(error);
      }
    });
  };

  const handleOpenEditar = (produto) => {
    setCurrentProduto(produto);
    setFormData({ 
      nome: produto.nome, 
      preco: produto.preco, 
      categoria: produto.categoria 
    });
    setModalType("editar");
    setIsModalOpen(true);
  };

  const handleEditar = async () => {
    await withMinimumLoad(async () => {
      try {
        await api.put(`/Produto/${currentProduto.id}`, formData);
        addToast({ message: "Produto atualizado com sucesso!", type: "success" });
        fetchProdutos();
        setIsModalOpen(false);
      } catch (error) {
        addToast({ message: "Erro ao atualizar produto", type: "error" });
        console.error(error);
      }
    });
  };

  if (loading) return <Load text="Carregando produtos..." />;

  return (
    <div className="flex flex-col h-screen">
      {/* Header */}
      <header className="border-b border-blue-200 mx-5 pb-1 mt-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold flex items-center gap-2 text-blue-900">
          <Plus size={24} /> Produtos
        </h1>
        <button
          onClick={handleOpenCadastrar}
          className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded flex items-center gap-2 transition-colors"
        >
          <Plus size={20} /> Cadastrar  
        </button>
      </header>

      {/* Main */}
      <main className="flex-1 p-8">
        <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
          <thead>
            <tr className="bg-blue-100 text-blue-900">
              <th className="py-2 px-4 text-left">ID</th>
              <th className="py-2 px-4 text-left">Nome</th>
              <th className="py-2 px-4 text-left">Preço</th>
              <th className="py-2 px-4 text-left">Categoria</th>
              <th className="py-2 px-4 text-left">Ações</th>
            </tr>
          </thead>
          <tbody>
            {produtos.map((produto, index) => (
              <tr key={produto.id} className={index % 2 === 0 ? "bg-blue-50" : "bg-white"}>
                <td className="py-2 px-4">{produto.id}</td>
                <td className="py-2 px-4">{produto.nome}</td>
                <td className="py-2 px-4">R$ {produto.preco}</td>
                <td className="py-2 px-4">{produto.categoria}</td>
                <td className="py-2 px-4 flex gap-2">
                  <button
                    onClick={() => handleOpenEditar(produto)}
                    className="text-blue-600 hover:text-green-600 transition-colors"
                  >
                    <Edit size={18} />
                  </button>
                  <button
                    onClick={() => handleOpenExcluir(produto)}
                    className="text-red-600 hover:text-red-400 transition-colors"
                  >
                    <Trash size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        title={
          modalType === "cadastrar" ? "Cadastrar Produto" :
          modalType === "editar" ? "Editar Produto" :
          "Confirmar Exclusão"
        }
        onClose={() => setIsModalOpen(false)}
        onConfirm={
          modalType === "cadastrar" ? handleCadastrar :
          modalType === "editar" ? handleEditar :
          handleExcluir
        }
      >
        {modalType === "cadastrar" || modalType === "editar" ? (
          <div className="flex flex-col gap-2">
            <input
              type="text"
              placeholder="Nome"
              className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-300"
              value={formData.nome}
              onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
            />
            <input
              type="text"
              placeholder="Preço"
              className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-green-300"
              value={formData.preco}
              onChange={(e) => {
                let value = e.target.value.replace(/\D/g, "");
                value = (Number(value) / 100).toFixed(2);
                setFormData({ ...formData, preco: value });
              }}
            />
            <input
              type="text"
              placeholder="Categoria"
              className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-300"
              value={formData.categoria}
              onChange={(e) => setFormData({ ...formData, categoria: e.target.value })}
            />
          </div>
        ) : (
          <p className="text-red-600 font-semibold">
            Você tem certeza que deseja excluir o produto "{currentProduto?.nome}"?
          </p>
        )}
      </Modal>
    </div>
  );
}
