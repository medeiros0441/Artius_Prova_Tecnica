// src/pages/Sobre.jsx
import React from "react";

export default function Sobre() {
  return (
    <div className="flex-1 p-8 bg-gray-100">
      <h1 className="text-3xl font-bold mb-4">Prova Técnica – Cadastro de Produtos</h1>

      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">Objetivo</h2>
        <p>Avaliar lógica, boas práticas e familiaridade com tecnologias modernas, incluindo .NET Core, Entity Framework e React.</p>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">Desafio</h2>
        <p>Desenvolver uma <strong>API REST</strong> simples para cadastro de produtos, com front-end que consome essa API.</p>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">Tecnologias Utilizadas</h2>
        <h3 className="font-semibold">Backend</h3>
        <ul className="list-disc ml-6 mb-2">
          <li>.NET 7</li>
          <li>Entity Framework Core (SQLite)</li>
          <li>Swagger para documentação</li>
          <li>Princípios SOLID aplicados: 
            <ul className="list-disc ml-6">
              <li>Single Responsibility Principle</li>
              <li>Dependency Inversion Principle</li>
            </ul>
          </li>
          <li>Estrutura modular: Controllers, Services, DTOs, Models e Data</li>
        </ul>

        <h3 className="font-semibold mt-2">Frontend</h3>
        <ul className="list-disc ml-6">
          <li>React</li>
          <li>TailwindCSS para estilos</li>
          <li>Axios para consumo da API</li>
          <li>Componentes reutilizáveis: Modal, Toast, Loader, Input com máscara monetária</li>
          <li>Rotas gerenciadas com React Router</li>
          <li>Validações básicas e feedback visual</li>
        </ul>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">Funcionalidades</h2>
        <h3 className="font-semibold">Backend</h3>
        <ul className="list-disc ml-6">
          <li>GET /Produto – Lista todos os produtos</li>
          <li>POST /Produto – Cadastra um novo produto</li>
          <li>GET /Produto/{'{id}'} – Retorna produto por ID</li>
          <li>PUT /Produto/{'{id}'} – Atualiza produto existente</li>
          <li>DELETE /Produto/{'{id}'} – Remove produto</li>
        </ul>

        <h3 className="font-semibold mt-2">Frontend</h3>
        <ul className="list-disc ml-6">
          <li>Listagem de produtos em tabela</li>
          <li>Botão Cadastrar Produto abre modal para cadastro</li>
          <li>Botão de Excluir Produto abre modal de confirmação</li>
          <li>Validação de backend disponível (verifica se a API está online)</li>
          <li>Inputs de preço com máscara para centavos</li>
          <li>Feedback visual com Toast</li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-2">Estrutura do Projeto</h2>
        <pre className="bg-gray-200 p-4 rounded text-sm overflow-x-auto">
{`ProdutoApi/
│
├── Controllers/
├── DTOs/
├── Models/
├── Services/
├── Data/
├── Migrations/
├── Program.cs
└── ProdutoApi.csproj

frontend/
│
├── components/
│   ├── ui/
│   └── Header/Footer
├── pages/
├── utils/
└── App.jsx`}
        </pre>
      </section>
    </div>
  );
}
