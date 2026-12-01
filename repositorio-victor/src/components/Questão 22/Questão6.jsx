import { useState } from "react";

export default function Questao6() {
  const [tarefas, setTarefas] = useState([{
    id: Date.now(), texto: ''
  }])
  const add = (e) => {
    e.preventDefault()
    if(!tarefa.texto.trim()){
        return
    }
        setTarefas([...tarefas, tarefas.texto])
  }
  return (
    <div>
        <input type="text"
        value={tarefas.texto}
        placeholder="Tarefa:"
        onChange={(e) => {
            setTarefas({...tarefas, texto: e.target.value})
        }} />
        <button onClick={add}>Adicionar</button>
      <ul>
        {tarefas.map((item) => (
          <li key={item.id}>Texto: {item.texto}</li>
        ))}
      </ul>
    </div>
  );
}
