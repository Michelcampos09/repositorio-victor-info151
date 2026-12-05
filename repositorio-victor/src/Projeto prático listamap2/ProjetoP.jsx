import { useState } from "react";

export default function ProjetoP() {
  const [tarefas, setTarefas] = useState([
    {
      id: 1,
      texto: "Michel é o melhor professor",
      concluida: false,
      pendente: false,
    },
  ]);
  const [tarefa, setTarefa] = useState("");

  const addTarefa = () => {
    if (!tarefa.trim()) return;
    setTarefas([
      ...tarefas,
      {
        id: Date.now(),
        texto: tarefa,
        concluida: false,
        pendente: false,
      },
    ]);
    setTarefa("");
  };

  const deleteTarefa = (id) => {
    setTarefas(tarefas.filter((item) => item.id !== id));
  };

  const [itemSendoEditadoId, setItemSendoEditadoId] = useState(null);
  const [textoEditado, setTextoEditado] = useState("");

  const entrarEmEditar = (item) => {
    setItemSendoEditadoId(item.id);
    setTextoEditado(item.texto);
  };

  const salvarEdicao = (id) => {
    if (textoEditado) {
      setTarefas(
        tarefas.map((item) =>
          item.id === id ? { ...item, texto: textoEditado } : item,
        ),
      );
      setItemSendoEditadoId(null);
    }
  };

  const toggleConcluida = (id) => {
    setTarefas(
      tarefas.map((item) =>
        item.id === id ? { ...item, concluida: !item.concluida } : item,
      ),
    );
  };

  const togglePendente = (id) => {
    setTarefas(
      tarefas.map((item) =>
        item.id === id ? { ...item, pendente: !item.pendente } : item,
      ),
    );
  };

  return (
    <div>
      <div>
        <input
          type="text"
          placeholder="Tarefa:"
          value={tarefa}
          onChange={(e) => {
            setTarefa(e.target.value);
          }}
        />
        <button onClick={addTarefa}>Adicionar</button>
      </div>
      <ul>
        {tarefas.map((item) => (
          <li key={item.id}>
            {itemSendoEditadoId === item.id ? (
              <>
                <input
                  type="text"
                  value={textoEditado}
                  onChange={(e) => {
                    setTextoEditado(e.target.value);
                  }}
                />
                <button onClick={() => salvarEdicao(item.id)}>Salvar</button>
                <button onClick={() => setItemSendoEditadoId(null)}>
                  Cancelar
                </button>
              </>
            ) : (
              <div style={{ display: "flex", flexDirection: "column" }}>
                <label>
                  Concluida:
                  <input
                    type="checkbox"
                    value={tarefas.concluida}
                    onChange={() => toggleConcluida(item.id)}
                  />
                </label>
                <label>
                  Pendente:
                  <input
                    type="checkbox"
                    value={tarefas.pendente}
                    onChange={() => togglePendente(item.id)}
                  />
                </label>
                <span
                  style={{
                    textDecoration: item.concluida ? "line-through" : "none",
                    color: item.pendente ? "orange" : "grey",
                  }}
                >
                  {item.texto}
                </span>
                <button onClick={() => entrarEmEditar(item)}>Editar</button>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
