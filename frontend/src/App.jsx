import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import Login from "./pages/Login";
import Cadastro from "./pages/Cadastro";
import Chamados from "./pages/Chamados";
import Mensagem from "./components/Mensagem";
import {
  definirToken,
  registrarSessaoExpirada
} from "./services/api";
import "./App.css";

export default function App() {
  const [token, setToken] = useState(null);
  const [avisoSessao, setAvisoSessao] = useState("");

  function encerrarSessao() {
    definirToken(null);
    setToken(null);
    setAvisoSessao("");
  }

  function iniciarSessao(novoToken) {
    setAvisoSessao("");
    setToken(novoToken);
  }

  useEffect(() => {
    return registrarSessaoExpirada(() => {
      definirToken(null);
      setToken(null);
      setAvisoSessao(
        "Sua sessão expirou ou é inválida. Entre novamente."
      );
    });
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route element={
          <Layout
            autenticado={Boolean(token)}
            onLogout={encerrarSessao}
          />
        }>
          <Route
            path="/"
            element={<Navigate to="/login" replace />}
          />

          <Route
            path="/login"
            element={
              token
                ? <Navigate to="/chamados" replace />
                : (
                  <>
                    {avisoSessao && (
                      <Mensagem tipo="erro">
                        {avisoSessao}
                      </Mensagem>
                    )}
                    <Login onLogin={iniciarSessao} />
                  </>
                )
            }
          />

          <Route
            path="/cadastro"
            element={
              token
                ? <Navigate to="/chamados" replace />
                : <Cadastro />
            }
          />

          <Route
            path="/chamados"
            element={
              token
                ? <Chamados />
                : <Navigate to="/login" replace />
            }
          />

          <Route
            path="*"
            element={<Navigate to="/login" replace />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
