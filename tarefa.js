import React from 'react';
const ListaTarefas = () => {
  const tarefas = [
    { id: 1, texto: "Estudar Hooks do React", categoria: "Estudo" },
    { id: 2, texto: "Revisar lógica de componentes", categoria: "Estudo" },
    { id: 3, texto: "Fazer exercícios de JSX", categoria: "Prática" },
    { id: 4, texto: "Configurar ambiente de desenvolvimento", categoria: "Setup" },
    { id: 5, texto: "Ler documentação sobre Fragmentos", categoria: "Leitura" }
  ];

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>Minhas Tarefas de React</h2>
      <ul>
        {tarefas.map((tarefa) => (
          <li key={tarefa.id} style={{ marginBottom: '10px' }}>
            <React.Fragment>
              <strong>{tarefa.texto}</strong>
              <span style={{ 
                marginLeft: '10px', 
                fontSize: '12px', 
                backgroundColor: '#eee', 
                padding: '2px 6px', 
                borderRadius: '4px' 
              }}>
                {tarefa.categoria}
              </span>
            </React.Fragment>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ListaTarefas;