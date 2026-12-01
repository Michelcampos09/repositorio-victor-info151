import { useState } from "react";

export default function Questao5() {
  const [tarefas, setTarefas] = useState(['item'])
  const [tarefa, setTarefa] = useState('')
  const add = (e) => {
    e.preventDefault()
    if(!tarefa.trim()){
        return
    }
    setTarefas([...tarefas, tarefa])
  }
  return (
    <div>
        <input type="text"
        value={tarefa}
        placeholder="Tarefa:"
        onChange={(e) => {
            setTarefa(e.target.value)
        }} />
        <button onClick={add}>Adicionar</button>
      <ul>
        {tarefas.map((item, index) => (
          <li key={index}>Texto: {item}</li>
        ))}
      </ul>
    </div>
  );
}
