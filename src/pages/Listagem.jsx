import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Listagem.css";

const STORAGE_KEY = "professores";

function loadProfessores() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

function saveProfessores(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

export default function Listagem() {
  const [professores, setProfessores] = useState(loadProfessores());
  const navigate = useNavigate();

  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === STORAGE_KEY) setProfessores(loadProfessores());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  function handleDelete(id) {
    if (!confirm("Confirma exclusão deste professor?")) return;
    const novo = professores.filter((p) => p.id !== id);
    setProfessores(novo);
    saveProfessores(novo);
  }

  return (
    <main className="listagem-container">
      <h2>Professores Cadastrados</h2>
      {professores.length === 0 ? (
        <p>Nenhum professor cadastrado. Clique em “Novo Professor”.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Nome</th>
              <th>CPF</th>
              <th>Matrícula</th>
              <th>Formação</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {professores.map((p) => (
              <tr key={p.id}>
                <td>{p.nome}</td>
                <td>{p.cpf}</td>
                <td>{p.matricula}</td>
                <td>{p.formacao}</td>
                <td>
                  <button onClick={() => navigate(`/ver/${p.id}`)}>Ver</button>
                  <button onClick={() => navigate(`/editar/${p.id}`)}>Editar</button>
                  <button onClick={() => handleDelete(p.id)} className="btn-del">
                    Excluir
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  );
}
