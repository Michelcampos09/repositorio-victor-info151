import { useState } from "react";

export default function Questao11() {
  const [tarefas, setTarefas] = useState([
    {
      id: Date.now(),
      texto: "Valor para mudar",
      concluida: false,
    },
  ]);
  const toggle = (id) => {
    setTarefas(
      tarefas.map((item) =>
        item.id === id ? { ...item, concluida: !item.concluida } : item,
      ),
    );
  };
  return (
    <div>
      <ul>
        {tarefas.map((item) => (
          <>
            <li key={item.id}></li>
            <input
              type="checkbox"
              checked={item.concluida}
              onChange={() => toggle(item.id)}
            />
            <span
              style={{
                textDecoration:
                  item.concluida === true ? "line-through" : "none",
              }}
            >
              {item.texto}
            </span>
          </>
        ))}
      </ul>
    </div>
  );
}
