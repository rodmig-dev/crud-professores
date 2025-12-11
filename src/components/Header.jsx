import { Link } from "react-router-dom";
import "../styles/Header.css";

export default function Header() {
  return (
    <header className="header">
      <h1 className="header-title">Cadastro de Professores</h1>
      <nav className="header-nav">
        <Link to="/" className="btn-nav">Lista</Link>
        <Link to="/novo" className="btn-add">Novo Professor</Link>
      </nav>
    </header>
  );
}
