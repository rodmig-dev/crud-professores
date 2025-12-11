import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Listagem from "./pages/Listagem";
import ProfessorDetails from "./pages/DetalhesProfessor";
import ProfessorForm from "./pages/FormProfessor";
import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Listagem />} />
        <Route path="/novo" element={<ProfessorForm mode="create" />} />
        <Route path="/ver/:id" element={<ProfessorDetails />} />
        <Route path="/editar/:id" element={<ProfessorForm mode="edit" />} />
      </Routes>
    </BrowserRouter>
  );
}
