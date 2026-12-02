import { useState } from "react";

export default function Questao9() {
  const [tarefas, setTarefas] = useState([
    {
      id: Date.now(),
      texto: "Valor para mudar",
    },
  ]);
  const editar = (id) => {
    const novoTexto = prompt("O que você quer mudar");
    if (novoTexto) {
      const tarefasAtualizadas = tarefas.map((item) =>
        item.id === id ? { ...item, texto: novoTexto } : item,
      );
      setTarefas(tarefasAtualizadas);
    }
  };
  return (
    <div>
      <ul>
        {tarefas.map((item) => (
          <div>
            <li key={item.id}>{item.texto}</li>
            <button onClick={() => editar(item.id)}>Editar</button>
          </div>
        ))}
      </ul>
    </div>
  );
}
