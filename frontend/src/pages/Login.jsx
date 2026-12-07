import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Input from "../components/Input";
import Mensagem from "../components/Mensagem";
import api, { definirToken } from "../services/api";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  const navigate = useNavigate();

  async function entrar(evento) {
    evento.preventDefault();

    if (carregando) return;

    setErro("");

    if (!email.trim() || !senha) {
      setErro("Informe o e-mail e a senha.");
      return;
    }

    setCarregando(true);

    try {
      const resposta = await api.post("/auth/login", {
        email: email.trim(),
        senha
      });

      const token = resposta.data.token;

      definirToken(token);

      await api.get("/auth/me");

      setSenha("");
      onLogin(token);
      navigate("/chamados");
    } catch (erro) {
      definirToken(null);

      setErro(
        erro.response?.data?.mensagem ||
        "Não foi possível entrar. Verifique a conexão com a API."
      );
    } finally {
      setCarregando(false);
    }
  }

  return (
    <section className="page pagina-auth">
      <h2>Login</h2>
      <p>Acesse sua conta para acompanhar seus chamados.</p>

      <form onSubmit={entrar}>
        <Input
          label="E-mail"
          id="email"
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          maxLength={254}
          autoComplete="email"
          required
        />

        <Input
          label="Senha"
          id="senha"
          type="password"
          value={senha}
          onChange={e => setSenha(e.target.value)}
          autoComplete="current-password"
          required
        />

        <button
          className="botao-primario"
          type="submit"
          disabled={carregando}
        >
          {carregando ? "Entrando..." : "Entrar"}
        </button>
      </form>

      {erro && <Mensagem tipo="erro">{erro}</Mensagem>}

      <p className="link-auth">
        Não possui uma conta? <Link to="/cadastro">Cadastre-se</Link>
      </p>
    </section>
  );
}