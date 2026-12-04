import { useState } from "react";

function CartaoPerfil() {
  const frases = [
    "Mantenha o ritmo constante nos estudos e nos treinos durante a semana.",
    "Mais um bloco de 25 minutos concluído! Foco total na revisão.",
    "Treino pago! A constância diária vence qualquer desculpa.",
    "Disciplina é fazer o que precisa ser feito mesmo nos dias cansativos.",
    "Meta de hoje em andamento: estudo técnico + condicionamento físico.",
    "Quem vai carregar os barcos? Não pare quando estiver cansado, pare quando terminar. Stay hard!"
  ];

  const [indice, setIndice] = useState(0);

  function proximaFrase() {
    setIndice((indice + 1) % frases.length);
  }

  return (
    <div className="card shadow-sm border-0">
      <div className="card-body p-4">
        <div className="d-flex justify-content-between align-items-start flex-wrap gap-2 mb-3">
          <div>
            <span className="badge bg-success mb-2">Foco Ativo</span>
            <h2 className="card-title h4 mb-1">João Victor</h2>
            <p className="text-muted mb-0">
              Rotina de estudos técnicos, revisão de conteúdos e treino diário
            </p>
          </div>
          <span className="badge bg-secondary">Meta Semanal: 100%</span>
        </div>

        <ul className="list-group list-group-flush mb-3">
          <li className="list-group-item px-0">
            <strong>Estudos:</strong> blocos focados de leitura, exercícios e resumos
          </li>
          <li className="list-group-item px-0">
            <strong>Treino:</strong> sessão de condicionamento e força no fim do dia
          </li>
          <li className="list-group-item px-0">
            <strong>Disciplina:</strong> constância diária sem deixar acumular tarefas
          </li>
        </ul>

        <div className="alert alert-info mb-3" role="alert">
          {frases[indice]}
        </div>

        <button type="button" className="btn btn-primary" onClick={proximaFrase}>
          Gerar nova frase de foco
        </button>
      </div>
    </div>
  );
}

export default CartaoPerfil;