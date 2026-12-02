import { useState } from "react";

export default function Questao6() {
  const [tarefas, setTarefas] = useState([
    {
      id: Date.now(),
      texto: "Bruh",
    },
  ]);

  const [tarefa, setTarefa] = useState("");

  const add = (e) => {
    if (!tarefa.trim()) {
      return;
    }
    setTarefas([
      ...tarefas,
      {
        id: Date.now(),
        texto: tarefa.trim(),
      },
    ]);
    setTarefa("");
  };

  const deletar = (id) => {
    setTarefas(tarefas.filter((item) => item.id !== id));
  };
  return (
    <div>
      <input
        type="text"
        value={tarefa}
        placeholder="Tarefa:"
        onChange={(e) => {
          setTarefa(e.target.value);
        }}
      />
      <button onClick={add}>Adicionar</button>
      <ul>
        {tarefas.map((item) => (
          <div>
            <li key={item.id}>Tarefa: {item.texto}</li>
            <button onClick={() => deletar(item.id)}>Deletar</button>
          </div>
        ))}
      </ul>
    </div>
  );
}
