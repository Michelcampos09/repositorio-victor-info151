import { useState } from "react";

export default function Questao12() {
  const [tarefas, setTarefas] = useState([
    {
      id: 1,
      texto: "Primeira tarefa teste",
      concluida: false,
    },
  ]);
  const [tarefa, setTarefa] = useState("");
  const addTarefa = () => {
    if (!tarefa.trim()) return;
    setTarefas([
      ...tarefas,
      {
        id: Date.now(),
        texto: tarefa.trim(),
        concluida: false,
      },
    ]);
    setTarefa("");
  };
  const addWtEnter = (e) => {
    if (e.key === "Enter") {
      addTarefa();
    }
  };
  const [editandoId, setEditandoId] = useState(null);
  const [textoEditar, setTextoEditar] = useState("");
  const entrarNoEditar = (item) => {
    setEditandoId(item.id);
    setTextoEditar(item.texto);
  };
  const salvarEdicao = (id) => {
    if (textoEditar) {
      setTarefas(
        tarefas.map((item) =>
          item.id === id ? { ...item, texto: textoEditar } : item,
        ),
      );
      setEditandoId(null);
    }
  };
  const deletar = (id) => {
    setTarefas(tarefas.filter((item) => item.id !== id));
  };
  return (
    <div>
      <div>
        <input
          type="text"
          value={tarefa}
          placeholder="Tarefa:"
          onChange={(e) => {
            setTarefa(e.target.value);
          }}
          onKeyDown={addWtEnter}
        />
        <button onClick={addTarefa}>Adicionar tarefa</button>
      </div>
      <ul>
        {tarefas.map((item) => (
          <li key={item.id}>
            {editandoId === item.id ? (
              <>
                <input
                  type="text"
                  value={textoEditar}
                  onChange={(e) => {
                    setTextoEditar(e.target.value);
                  }}
                />
                <button onClick={() => salvarEdicao(item.id)}>Salvar</button>
                <button onClick={() => setEditandoId(null)}>Cancelar</button>
              </>
            ) : (
              <>
                {item.texto}
                <button onClick={() => entrarNoEditar(item)}>Editar</button>
                <button onClick={() => deletar(item.id)}>Deletar</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
