import { useState } from "react";

export default function Vicente() {
  const [tarefas, setTarefas] = useState([]);
  const [tarefa, setTarefa] = useState("");
  const addTarefa = () => {
    setTarefas([...tarefas, { id: Date.now(), texto: tarefa }]);
    setTarefa("");
  };
  const remover = (id) => {
    setTarefas(tarefas.filter((item) => item.id !== id));
  };
  return (
    <div>
      <h1>Lista de tarefas</h1>
      <input
        type="text"
        value={tarefa}
        onChange={(e) => {
          setTarefa(e.target.value);
        }}
      />
      <button onClick={addTarefa}>Adicionar</button>
      <ul>
        {tarefas.map((item) => (
          <div>
            <li key={item.id}>{item.texto}</li>
            <button onClick={() => remover(item.id)}>Remover</button>
          </div>
        ))}
      </ul>
    </div>
  );
}
