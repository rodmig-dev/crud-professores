import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "../styles/DetalhesProfessor.css";

const STORAGE_KEY = "professores";

export default function ProfessorDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [professor, setProfessor] = useState(null);

  useEffect(() => {
    const arr = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    const found = arr.find((p) => p.id === id);
    if (!found) {
      alert("Professor não encontrado");
      navigate("/");
    } else setProfessor(found);
  }, [id, navigate]);

  if (!professor) return null;

  return (
    <main className="details-container">
      <h2>Detalhes do Professor</h2>
      <div className="info-grid">
        <p><strong>Nome:</strong> {professor.nome}</p>
        <p><strong>CPF:</strong> {professor.cpf}</p>
        <p><strong>Matrícula:</strong> {professor.matricula}</p>
        <p><strong>Formação:</strong> {professor.formacao}</p>
        <p><strong>Email:</strong> {professor.email}</p>
        <p><strong>Celular:</strong> {professor.celular}</p>
        <p><strong>Endereço:</strong> {professor.logradouro}, {professor.numero} - {professor.cidade}/{professor.uf}</p>
        <p><strong>CEP:</strong> {professor.cep}</p>
      </div>

      <div className="btn-group">
        <button onClick={() => navigate(`/editar/${professor.id}`)}>Editar</button>
        <button onClick={() => navigate("/")}>Voltar</button>
      </div>
    </main>
  );
}
