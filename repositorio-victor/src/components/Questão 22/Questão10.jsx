import { useState } from "react";

export default function Questao10() {
  const [tarefas, setTarefas] = useState([
    {
      id: Date.now(),
      texto: "Valor para mudar",
    },
  ]);
  const [editandoItemId, setEditandoItemId] = useState(null);
  const [textoEditar, setTextoEditar] = useState("");
  const editar = (item) => {
    setEditandoItemId(item.id);
    setTextoEditar(item.texto);
  };
  const salvar = (id) => {
    setTarefas(
      tarefas.map((item) =>
        item.id === id ? { ...item, texto: textoEditar } : item,
      ),
    );
    setEditandoItemId(null);
  };
  return (
    <div>
      <ul>
        {tarefas.map((item) => (
          <li key={item.id}>
            {editandoItemId === item.id ? (
              <>
                <input
                  type="text"
                  value={textoEditar}
                  onChange={(e) => {
                    setTextoEditar(e.target.value);
                  }}
                />
                <button onClick={() => salvar(item.id)}>Salvar</button>
                <button onClick={() => setEditandoItemId(null)}>
                  Cancelar
                </button>
              </>
            ) : (
              <>
                {item.texto}
                <button onClick={() => editar(item)}>Editar</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
