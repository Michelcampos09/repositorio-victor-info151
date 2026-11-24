import { useState } from "react";

export default function Questao4() {
  const [tarefa, setTarefa] = useState([
    { id: Date.now, texto: "Estudar react" },
  ]);

  return (
    <div>
      <ul>
        {tarefa.map((item) => (
          <li key={item.id}>Texto: {item.texto}</li>
        ))}
      </ul>
    </div>
  );
}
