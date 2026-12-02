import { useState } from 'react';

function Questao9() {
  const [tarefas, setTarefas] = useState([
    { id: 1, texto: "Estudar React" },
    { id: 2, texto: "Fazer exercícios" }
  ]);

  function editarTarefa(id) {
    const novoTexto = prompt("Novo texto:");
    
    if (novoTexto) {
      const tarefasAtualizadas = tarefas.map(tarefa => {
        if (tarefa.id === id) {
          return { ...tarefa, texto: novoTexto }; // Atualiza o texto da tarefa correspondente
        }
        return tarefa; 
      });

      setTarefas(tarefasAtualizadas);
    }
  }

  return (
    <div>
      {tarefas.map(tarefa => (
        <div key={tarefa.id}>
          <p>{tarefa.texto}</p>
          {/* Passando o id da tarefa específica para a função */}
          <button onClick={() => editarTarefa(tarefa.id)}>Editar</button>
        </div>
      ))}
    </div>
  );
}

export default Questao9;