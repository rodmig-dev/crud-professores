import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { uid, cpfMask, phoneMask, cepMask, onlyNumbers } from "../utils/masks";
import "../styles/FormProfessor.css";

const STORAGE_KEY = "professores";

function loadProfessores() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

function saveProfessores(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

export default function ProfessorForm({ mode = "create" }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    nome: "",
    cpf: "",
    matricula: "",
    formacao: "",
    email: "",
    celular: "",
    logradouro: "",
    numero: "",
    complemento: "",
    cidade: "",
    cep: "",
    uf: "",
  });

  useEffect(() => {
    if (mode === "edit" && id) {
      const arr = loadProfessores();
      const found = arr.find((x) => x.id === id);
      if (found) setForm(found);
      else {
        alert("Professor não encontrado");
        navigate("/");
      }
    }
  }, [id, mode, navigate]);

  const onChange = (e) => {
    const { name, value } = e.target;
    let v = value;
    if (name === "cpf") v = cpfMask(value);
    if (name === "celular") v = phoneMask(value);
    if (name === "cep") v = cepMask(value);
    setForm((f) => ({ ...f, [name]: v }));
  };

  const validate = () => {
    if (!form.nome.trim()) return "Nome é obrigatório";
    if (onlyNumbers(form.cpf).length !== 11) return "CPF inválido";
    if (!form.matricula) return "Matrícula obrigatória";
    if (!form.formacao) return "Formação obrigatória";
    if (!form.email.includes("@")) return "Email inválido";
    if (!form.cidade.trim()) return "Cidade obrigatória";
    return null;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = validate();
    if (err) return alert(err);
    const arr = loadProfessores();

    if (mode === "create") {
      arr.push({ ...form, id: uid() });
    } else {
      const idx = arr.findIndex((p) => p.id === id);
      if (idx !== -1) arr[idx] = { ...form, id };
    }
    saveProfessores(arr);
    navigate("/");
  };

  return (
    <main className="form-container">
      <h2>{mode === "create" ? "Novo Professor" : "Editar Professor"}</h2>
      <form onSubmit={handleSubmit}>
        <label>Nome completo</label>
        <input name="nome" value={form.nome} onChange={onChange} />

        <label>CPF</label>
        <input name="cpf" value={form.cpf} onChange={onChange} placeholder="000.000.000-00" />

        <label>Matrícula</label>
        <input name="matricula" value={form.matricula} onChange={onChange} />

        <label>Formação</label>
        <select name="formacao" value={form.formacao} onChange={onChange}>
          <option value="">-- selecione --</option>
          <option>Licenciatura em Matemática</option>
          <option>Engenharia de Software</option>
          <option>Química</option>
          <option>Letras</option>
          <option>Outra</option>
        </select>

        <label>Email</label>
        <input name="email" value={form.email} onChange={onChange} />

        <label>Celular</label>
        <input name="celular" value={form.celular} onChange={onChange} />

        <label>Endereço</label>
        <input name="logradouro" value={form.logradouro} onChange={onChange} placeholder="Rua / Av." />

        <label>Número</label>
        <input name="numero" value={form.numero} onChange={onChange} />

        <label>Cidade</label>
        <input name="cidade" value={form.cidade} onChange={onChange} />

        <label>CEP</label>
        <input name="cep" value={form.cep} onChange={onChange} placeholder="00000-000" />

        <label>UF</label>
        <select name="uf" value={form.uf} onChange={onChange}>
          <option value="">-- selecione --</option>
          {["SP","RJ","MG","ES","RS","PR","SC","BA","CE","PE","AM","PA","DF","GO","MT","MS","PB","RN","AL","SE","TO","RO","RR","AC","AP","MA","PI"].map((uf) => (
            <option key={uf}>{uf}</option>
          ))}
        </select>

        <div className="btn-group">
          <button type="submit">Salvar</button>
          <button type="button" onClick={() => navigate(-1)}>Cancelar</button>
        </div>
      </form>
    </main>
  );
}
