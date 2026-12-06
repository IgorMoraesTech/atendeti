import { NavLink, Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="app-layout">
      <header className="header">
        <h1>AtendeTI</h1>

        <nav>
          <NavLink to="/login">Login</NavLink>
          <NavLink to="/cadastro">Cadastro</NavLink>
          <NavLink to="/chamados">Chamados</NavLink>
        </nav>
      </header>

      <main className="container">
        <Outlet />
      </main>

      <footer className="footer">
        AtendeTI - Sistema de Suporte de Informatica
      </footer>
    </div>
  );
}
