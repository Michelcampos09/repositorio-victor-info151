import { useState } from "react";

export default function Questao14() {
  const [contatos, setContatos] = useState([
    {
      id: 1,
      nome: "Michel",
      telefone: "(21) 973137911",
    },
  ]);
  const [editandoId, setEditandoId] = useState(null);
  const [textoEditado, setTextoEditado] = useState("");
  const [telefoneEditado, setTelefoneEditado] = useState("");
  const entrarEmEdicao = (item) => {
    setEditandoId(item.id);
    setTextoEditado(item.nome);
    setTelefoneEditado(item.telefone);
  };
  const salvar = (id) => {
    if (textoEditado.trim() && telefoneEditado.trim()) {
      setContatos(
        contatos.map((item) =>
          item.id === id
            ? {
                ...item,
                nome: textoEditado.trim(),
                telefone: telefoneEditado.trim(),
              }
            : item,
        ),
      );
      setEditandoId(null);
    }
  };
  const [contato, setContato] = useState({
    nomeInput: "",
    telefoneInput: "",
  });
  const addContato = () => {
    if (!contato.nomeInput.trim()) return;
    setContatos([
      ...contatos,
      {
        id: Date.now(),
        nome: contato.nomeInput.trim(),
        telefone: contato.telefoneInput.trim(),
      },
    ]);
    setContato("");
  };
  const excluir = (id) => {
    setContatos(contatos.filter((item) => item.id !== id));
  };
  const [busca, setBusca] = useState("");
  const contatosFiltrados = contatos.filter((item) =>
    item.nome.toLowerCase().includes(busca.toLowerCase()),
  );
  return (
    <div>
      <div>
        <input
          type="text"
          placeholder="Nome: "
          value={contato.nomeInput}
          onChange={(e) => {
            setContato({ ...contato, nomeInput: e.target.value });
          }}
        />
        <input
          type="text"
          placeholder="Telefone: "
          value={contato.telefoneInput}
          onChange={(e) => {
            setContato({ ...contato, telefoneInput: e.target.value });
          }}
        />
        <button onClick={addContato}>Adicionar</button>
      </div>
      <ul>
        {contatosFiltrados.map((item) => (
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
                  type="text"
                  value={telefoneEditado}
                  onChange={(e) => {
                    setTelefoneEditado(e.target.value);
                  }}
                />
                <button onClick={() => salvar(item.id)}>Salvar</button>
                <button onClick={() => setEditandoId(null)}>Cancelar</button>
              </>
            ) : (
              <>
                <input
                  type="text"
                  value={busca}
                  onChange={(e) => {
                    setBusca(e.target.value);
                  }}
                />
                {item.nome} - {item.telefone}
                <button onClick={() => entrarEmEdicao(item)}>Editar</button>
                <button onClick={() => excluir(item.id)}>Excluir</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
