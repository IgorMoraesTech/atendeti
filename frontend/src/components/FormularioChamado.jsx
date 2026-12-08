import { useState } from "react";
import Input from "./Input";
import Mensagem from "./Mensagem";
import api from "../services/api";
import "./FormularioChamado.css";

export default function FormularioChamado({
  chamado = null,
  onSalvo,
  onCancelar
}) {
  const editando = chamado !== null;

  const [dados, setDados] = useState({
    titulo: chamado?.titulo ?? "",
    descricao: chamado?.descricao ?? "",
    categoria: chamado?.categoria ?? "",
    prioridade: chamado?.prioridade ?? "media",
    status: chamado?.status ?? "aberto"
  });

  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  function alterarCampo(evento) {
    const { name, value } = evento.target;

    setDados(anteriores => ({
      ...anteriores,
      [name]: value
    }));
  }

  async function salvar(evento) {
    evento.preventDefault();

    if (carregando) return;

    setErro("");

    const titulo = dados.titulo.trim();
    const descricao = dados.descricao.trim();

    if (titulo.length < 3 || titulo.length > 100) {
      setErro("O título deve ter entre 3 e 100 caracteres.");
      return;
    }

    if (descricao.length < 10 || descricao.length > 2000) {
      setErro("A descrição deve ter entre 10 e 2000 caracteres.");
      return;
    }

    if (!["hardware", "software", "rede", "outros"].includes(dados.categoria)) {
      setErro("Selecione uma categoria válida.");
      return;
    }

    if (!["baixa", "media", "alta"].includes(dados.prioridade)) {
      setErro("Selecione uma prioridade válida.");
      return;
    }

    if (!["aberto", "em andamento", "resolvido"].includes(dados.status)) {
      setErro("Selecione um status válido.");
      return;
    }

    setCarregando(true);

    let resultado;

    try {
      const conteudo = {
        ...dados,
        titulo,
        descricao
      };

      const resposta = editando
        ? await api.patch(`/chamados/${chamado._id}`, conteudo)
        : await api.post("/chamados", conteudo);

      resultado = resposta.data;
    } catch (erro) {
      setErro(
        erro.response?.data?.mensagem ||
        "Não foi possível salvar o chamado. Verifique a conexão com a API."
      );
      return;
    } finally {
      setCarregando(false);
    }

    onSalvo(resultado);
  }

  return (
    <section className="page formulario-chamado">
      <h2>{editando ? "Editar chamado" : "Novo chamado"}</h2>

      <form onSubmit={salvar}>
        <Input
          label="Título"
          id="titulo-chamado"
          name="titulo"
          value={dados.titulo}
          onChange={alterarCampo}
          minLength={3}
          maxLength={100}
          disabled={carregando}
          required
        />

        <div className="input-group">
          <label htmlFor="descricao-chamado">Descrição</label>
          <textarea
            id="descricao-chamado"
            name="descricao"
            value={dados.descricao}
            onChange={alterarCampo}
            minLength={10}
            maxLength={2000}
            rows={5}
            disabled={carregando}
            required
          />
        </div>

        <div className="input-group">
          <label htmlFor="categoria-chamado">Categoria</label>
          <select
            id="categoria-chamado"
            name="categoria"
            value={dados.categoria}
            onChange={alterarCampo}
            disabled={carregando}
            required
          >
            <option value="">Selecione uma categoria</option>
            <option value="hardware">Hardware</option>
            <option value="software">Software</option>
            <option value="rede">Rede</option>
            <option value="outros">Outros</option>
          </select>
        </div>

        <div className="input-group">
          <label htmlFor="prioridade-chamado">Prioridade</label>
          <select
            id="prioridade-chamado"
            name="prioridade"
            value={dados.prioridade}
            onChange={alterarCampo}
            disabled={carregando}
            required
          >
            <option value="baixa">Baixa</option>
            <option value="media">Média</option>
            <option value="alta">Alta</option>
          </select>
        </div>

        <div className="input-group">
          <label htmlFor="status-chamado">Status</label>
          <select
            id="status-chamado"
            name="status"
            value={dados.status}
            onChange={alterarCampo}
            disabled={carregando}
            required
          >
            <option value="aberto">Aberto</option>
            <option value="em andamento">Em andamento</option>
            <option value="resolvido">Resolvido</option>
          </select>
        </div>

        <div className="acoes-formulario">
          <button
            className="botao-cancelar"
            type="button"
            onClick={onCancelar}
            disabled={carregando}
          >
            Cancelar
          </button>

          <button
            className="botao-primario"
            type="submit"
            disabled={carregando}
          >
            {carregando ? "Salvando..." : "Salvar chamado"}
          </button>
        </div>
      </form>

      {erro && <Mensagem tipo="erro">{erro}</Mensagem>}
    </section>
  );
}