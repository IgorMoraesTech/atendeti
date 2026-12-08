import { useEffect, useState } from "react";
import Mensagem from "../components/Mensagem";
import DetalhesChamado from "../components/DetalhesChamado";
import FormularioChamado from "../components/FormularioChamado";
import ExcluirChamado from "../components/ExcluirChamado";
import api from "../services/api";

export default function Chamados() {
  const [chamados, setChamados] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [tentativa, setTentativa] = useState(0);
  const [chamadoSelecionado, setChamadoSelecionado] = useState(null);
  const [formulario, setFormulario] = useState(null);
  const [sucesso, setSucesso] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function buscarChamados() {
      try {
        const resposta = await api.get("/chamados", {
          signal: controller.signal
        });

        if (!Array.isArray(resposta.data)) {
          throw new Error("Resposta invalida da API.");
        }

        if (!controller.signal.aborted) {
          setChamados(resposta.data);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setErro(
            error.response?.status === 401
              ? "Sessao invalida. Recarregue a pagina e entre novamente."
              : "Nao foi possivel carregar os chamados."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setCarregando(false);
        }
      }
    }

    buscarChamados();

    return () => controller.abort();
  }, [tentativa]);

  function tentarNovamente() {
    setErro("");
    setCarregando(true);
    setTentativa(valor => valor + 1);
  }

  function novoChamado() {
    setSucesso("");
    setFormulario({ chamado: null });
  }

  function editarChamado(chamado) {
    setSucesso("");
    setFormulario({ chamado });
  }

  function cancelarFormulario() {
    setFormulario(null);
  }

  function aoSalvar() {
    setSucesso(
      formulario.chamado
        ? "Chamado atualizado com sucesso."
        : "Chamado criado com sucesso."
    );

    setFormulario(null);
    setChamadoSelecionado(null);
    tentarNovamente();
  }

  function aoExcluir(chamadoId) {
    setChamados(atuais =>
      atuais.filter(chamado => chamado._id !== chamadoId)
    );

    setChamadoSelecionado(atual =>
      atual === chamadoId ? null : atual
    );

    setSucesso("Chamado excluído com sucesso.");
  }

  if (formulario) {
    return (
      <FormularioChamado
        key={formulario.chamado?._id ?? "novo"}
        chamado={formulario.chamado}
        onSalvo={aoSalvar}
        onCancelar={cancelarFormulario}
      />
    );
  }

  return (
    <section className="page">
      <h2>Meus Chamados</h2>
      <p>Acompanhe e gerencie seus chamados de suporte.</p>

      {!carregando && !erro && (
        <button
          type="button"
          className="botao-primario"
          onClick={novoChamado}
        >
          Novo chamado
        </button>
      )}

      {sucesso && (
        <Mensagem tipo="sucesso">{sucesso}</Mensagem>
      )}

      {carregando && (
        <Mensagem>Carregando chamados...</Mensagem>
      )}

      {!carregando && erro && (
        <>
          <Mensagem tipo="erro">{erro}</Mensagem>

          <button
            type="button"
            className="botao-detalhes"
            onClick={tentarNovamente}
          >
            Tentar novamente
          </button>
        </>
      )}

      {!carregando && !erro && chamados.length === 0 && (
        <Mensagem>Voce ainda nao possui chamados.</Mensagem>
      )}

      {!carregando && !erro && chamados.length > 0 && (
        <ul className="lista-chamados">
          {chamados.map(chamado => (
            <li className="card-chamado" key={chamado._id}>
              <h3>{chamado.titulo}</h3>
              <p>Categoria: {chamado.categoria}</p>
              <p>Prioridade: {chamado.prioridade}</p>
              <p>Status: {chamado.status}</p>

              <button
                type="button"
                className="botao-detalhes"
                aria-expanded={chamadoSelecionado === chamado._id}
                onClick={() =>
                  setChamadoSelecionado(atual =>
                    atual === chamado._id ? null : chamado._id
                  )
                }
              >
                {chamadoSelecionado === chamado._id
                  ? "Fechar detalhes"
                  : "Ver detalhes"}
              </button>

              <button
                type="button"
                className="botao-detalhes"
                onClick={() => editarChamado(chamado)}
              >
                Editar chamado
              </button>

              <ExcluirChamado
                chamadoId={chamado._id}
                onExcluido={aoExcluir}
              />

              {chamadoSelecionado === chamado._id && (
                <DetalhesChamado
                  key={chamado._id}
                  chamadoId={chamado._id}
                />
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
