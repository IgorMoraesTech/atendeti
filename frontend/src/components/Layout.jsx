import { NavLink, Outlet } from "react-router-dom";
import "./Sessao.css";

export default function Layout({ autenticado, onLogout }) {
  return (
    <div className="app-layout">
      <header className="header">
        <h1>AtendeTI</h1>

        <nav>
          {autenticado ? (
            <>
              <NavLink to="/chamados">Chamados</NavLink>

              <button
                type="button"
                className="botao-sair"
                onClick={onLogout}
              >
                Sair
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login">Login</NavLink>
              <NavLink to="/cadastro">Cadastro</NavLink>
            </>
          )}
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
