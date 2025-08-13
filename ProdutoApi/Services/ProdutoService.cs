using ProdutoApi.Data;
using ProdutoApi.DTOs;
using ProdutoApi.Models;

namespace ProdutoApi.Services
{
    public class ProdutoService
    {
        private readonly AppDbContext _context;

        public ProdutoService(AppDbContext context)
        {
            _context = context;
        }

        /// <summary>
        /// Retorna todos os produtos cadastrados.
        /// </summary>
        public IEnumerable<Produto> GetAll()
        {
            return _context.Produtos.ToList();
        }

        /// <summary>
        /// Retorna um produto específico pelo ID.
        /// </summary>
        public Produto? GetById(int id)
        {
            return _context.Produtos.FirstOrDefault(p => p.Id == id);
        }

        /// <summary>
        /// Cria um novo produto a partir de um DTO.
        /// </summary>
        public Produto Create(ProdutoDTO dto)
        {
            var produto = new Produto
            {
                Nome = dto.Nome,
                Preco = dto.Preco,
                Categoria = dto.Categoria
            };

            _context.Produtos.Add(produto);
            _context.SaveChanges();

            return produto; // Retorna o produto criado
        }

        /// <summary>
        /// Atualiza um produto existente.
        /// </summary>
        public Produto? Update(int id, ProdutoDTO dto)
        {
            var produto = _context.Produtos.FirstOrDefault(p => p.Id == id);

            if (produto == null)
                return null; // Produto não encontrado

            // Atualiza os campos
            produto.Nome = dto.Nome;
            produto.Preco = dto.Preco;
            produto.Categoria = dto.Categoria;

            _context.SaveChanges();
            return produto; // Retorna o produto atualizado
        }

        /// <summary>
        /// Exclui um produto pelo ID.
        /// </summary>
        public bool Delete(int id)
        {
            var produto = _context.Produtos.FirstOrDefault(p => p.Id == id);

            if (produto == null)
                return false; // Produto não encontrado

            _context.Produtos.Remove(produto);
            _context.SaveChanges();
            return true; // Produto removido com sucesso
        }
    }
}
