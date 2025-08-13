// App.jsx
import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Produtos from "./pages/Produtos";
import Sobre from "./pages/Sobre";
import BackendCheckerModal from "./components/BackendCheckerModal";
import { ToastProvider } from "./components/ui/ToastProvider";
import api from "./utils/api";

export default function App() {
  const [backendAvailable, setBackendAvailable] = useState(null); // null = verificando

  const checkBackend = async () => {
    try {
      await api.get("/Produto");
      setBackendAvailable(true);
    } catch (error) {
      setBackendAvailable(false);
    }
  };

  useEffect(() => {
    checkBackend();
  }, []);

  if (backendAvailable === null) {
    return <div className="flex items-center justify-center h-screen">Verificando backend...</div>;
  }

  return (
    <ToastProvider>
      <Router>

          {!backendAvailable && <BackendCheckerModal onRetry={checkBackend} />}
          {backendAvailable && (

        <Layout footer={<Footer />}>
          <Header />
            <Routes>
              <Route path="/" element={<Produtos />} />
              <Route path="/Sobre" element={<Sobre />} />
            </Routes>
        </Layout>
          )}
      </Router>
    </ToastProvider>
  );
}
