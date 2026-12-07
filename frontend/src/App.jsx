import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import Login from "./pages/Login";
import Cadastro from "./pages/Cadastro";
import Chamados from "./pages/Chamados";
import "./App.css";

export default function App() {
  const [token, setToken] = useState(null);

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route
            path="/"
            element={<Navigate to="/login" replace />}
          />

          <Route
            path="/login"
            element={
              token
                ? <Navigate to="/chamados" replace />
                : <Login onLogin={setToken} />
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