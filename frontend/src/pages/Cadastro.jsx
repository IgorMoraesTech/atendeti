import { useState } from "react";
import { Link } from "react-router-dom";
import Input from "../components/Input";
import Mensagem from "../components/Mensagem";
import api from "../services/api";

export default function Cadastro() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function cadastrar(evento) {
    evento.preventDefault();

    if (carregando) return;

    setErro("");
    setSucesso("");

    if (nome.trim().length < 3 || !email.trim() || senha.length < 8) {
      setErro("Preencha os campos corretamente.");
      return;
    }

    if (new TextEncoder().encode(senha).length > 72) {
      setErro("A senha deve ter no máximo 72 bytes.");
      return;
    }

    setCarregando(true);

    try {
      const resposta = await api.post("/auth/register", {
        nome: nome.trim(),
        email: email.trim(),
        senha
      });

      setSucesso(resposta.data.mensagem);
      setNome("");
      setEmail("");
      setSenha("");
    } catch (erro) {
      setErro(
        erro.response?.data?.mensagem ||
        "Não foi possível cadastrar. Verifique a conexão com a API."
      );
    } finally {
      setCarregando(false);
    }
  }

  return (
    <section className="page pagina-auth">
      <h2>Cadastro</h2>
      <p>Crie sua conta para utilizar o AtendeTI.</p>

      <form onSubmit={cadastrar}>
        <Input
          label="Nome"
          id="nome"
          value={nome}
          onChange={e => setNome(e.target.value)}
          minLength={3}
          maxLength={100}
          autoComplete="name"
          required
        />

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
          minLength={8}
          autoComplete="new-password"
          required
        />

        <button
          className="botao-primario"
          type="submit"
          disabled={carregando}
        >
          {carregando ? "Cadastrando..." : "Cadastrar"}
        </button>
      </form>

      {erro && <Mensagem tipo="erro">{erro}</Mensagem>}
      {sucesso && <Mensagem tipo="sucesso">{sucesso}</Mensagem>}

      <p className="link-auth">
        Já possui uma conta? <Link to="/login">Entrar</Link>
      </p>
    </section>
  );
}