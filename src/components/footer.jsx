import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#0a9396", color: "#fff", padding: "15px 0" }}>
      <nav style={{ display: "flex", justifyContent: "center", gap: "20px" }}>
        <Link to="/sobre" style={{ color: "#fff", textDecoration: "none" }}>Sobre</Link>
        <Link to="/servicos" style={{ color: "#fff", textDecoration: "none" }}>Serviços</Link>
        <Link to="/contato" style={{ color: "#fff", textDecoration: "none" }}>Contato</Link>
      </nav>
      <p style={{ textAlign: "center", marginTop: "10px" }}>© 2025 - Projeto React</p>
    </footer>
  );
} 