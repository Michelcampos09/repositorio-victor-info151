import { useState } from "react";

export default function Questao13() {
  const [produtos, setProdutos] = useState([
    {
      id: 1,
      nome: "Charuto cubano",
      preco: 10.5,
      estoque: 0,
    },
  ]);
  const [produtoNome, setProdutoNome] = useState("");
  const [produtoPreco, setProdutoPreco] = useState(0);
  const addProduto = () => {
    if (!produtoNome.trim()) return;
    setProdutos([
      ...produtos,
      {
        id: Date.now(),
        nome: produtoNome,
        preco: produtoPreco,
        estoque: 0,
      },
    ]);
    setProdutoNome("");
    setProdutoPreco(0);
  };
  const [estoque, setEstoque] = useState(0);
  const [precoEditado, setPrecoEditado] = useState(0);
  const [textoEditado, setTextoEditado] = useState("");
  const [editandoId, setEditandoId] = useState(null);
  const entrarEmEdicao = (item) => {
    setEditandoId(item.id);
    setTextoEditado(item.nome);
    setPrecoEditado(item.preco);
    setEstoque(item.estoque);
  };
  const salvar = (id) => {
    if (textoEditado && precoEditado) {
      setProdutos(
        produtos.map((item) =>
          item.id === id
            ? {
                ...item,
                nome: textoEditado,
                preco: Number(precoEditado),
                estoque: Number(estoque),
              }
            : item,
        ),
      );
      setEditandoId(null);
    }
  };
  const remover = (id) => {
    setProdutos(produtos.filter((item) => item.id !== id));
  };
  const addEstoque = () => {
    setEstoque(estoque + 1);
  };
  const menosEstoque = () => {
    setEstoque(estoque - 1);
    if (estoque === 0) {
      setEstoque(0);
    }
  };
  return (
    <div>
      <div>
        <input
          type="text"
          placeholder="Nome do produto:"
          value={produtoNome}
          onChange={(e) => {
            setProdutoNome(e.target.value);
          }}
        />
        <input
          type="number"
          value={produtoPreco}
          onChange={(e) => {
            setProdutoPreco(e.target.value);
          }}
        />
        <button onClick={addProduto}>Adicionar</button>
      </div>
      <ul>
        {produtos.map((item) => (
          <li key={item.id}>
            {editandoId === item.id ? (
              <>
                <input
                  type="text"
                  value={textoEditado}
                  onChange={(e) => {
                    setTextoEditado(e.target.value);
                  }}
                />
                <input
                  type="number"
                  value={precoEditado}
                  onChange={(e) => {
                    setPrecoEditado(e.target.value);
                  }}
                />
                <span>Estoque: {estoque}</span>
                <button onClick={addEstoque}>+</button>
                <button onClick={menosEstoque}>-</button>
                <button onClick={() => salvar(item.id)}>Salvar</button>
                <button onClick={() => setEditandoId(null)}>Cancelar</button>
              </>
            ) : (
              <>
                {item.nome} - {item.preco}R$ - Estoque: {item.estoque}
                <button onClick={() => entrarEmEdicao(item)}>Editar</button>
                <button onClick={() => remover(item.id)}>Remover</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
