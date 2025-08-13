using Microsoft.AspNetCore.Mvc;
using ProdutoApi.Services;
using ProdutoApi.DTOs;

namespace ProdutoApi.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class ProdutoController : ControllerBase
    {
        private readonly ProdutoService _service;

        public ProdutoController(ProdutoService service)
        {
            _service = service;
        }

        // Retorna todos os produtos
        [HttpGet]
        public IActionResult Get()
        {
            var produtos = _service.GetAll();
            return Ok(new { success = true, message = "Lista de produtos carregada com sucesso.", data = produtos });
        }

        // Retorna um produto específico pelo ID
        [HttpGet("{id}")]
        public IActionResult GetById(int id)
        {
            var produto = _service.GetById(id);
            if (produto == null)
                return NotFound(new { success = false, message = $"Produto com ID {id} não encontrado." });

            return Ok(new { success = true, message = "Produto encontrado com sucesso.", data = produto });
        }

        // Cria um novo produto
        [HttpPost]
        public IActionResult Post([FromBody] ProdutoDTO dto)
        {
            var produto = _service.Create(dto);
            return CreatedAtAction(nameof(GetById), new { id = produto.Id }, 
                new { success = true, message = "Produto criado com sucesso.", data = produto });
        }

        // Atualiza um produto existente
        [HttpPut("{id}")]
        public IActionResult Put(int id, [FromBody] ProdutoDTO dto)
        {
            var updated = _service.Update(id, dto);
            if (updated == null)
                return NotFound(new { success = false, message = $"Não foi possível atualizar. Produto com ID {id} não encontrado." });

            return Ok(new { success = true, message = "Produto atualizado com sucesso.", data = updated });
        }

        // Remove um produto pelo ID
        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            var deleted = _service.Delete(id);
            if (!deleted)
                return NotFound(new { success = false, message = $"Não foi possível excluir. Produto com ID {id} não encontrado." });

            return Ok(new { success = true, message = "Produto excluído com sucesso." });
        }
    }
}
