import { useEffect, useState } from "react";
import Mensagem from "./Mensagem";
import api from "../services/api";

export default function DetalhesChamado({ chamadoId }) {
  const [chamado, setChamado] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function buscarDetalhes() {
      try {
        const resposta = await api.get(`/chamados/${chamadoId}`, {
          signal: controller.signal
        });

        if (resposta.data?._id !== chamadoId) {
          throw new Error("Resposta invalida da API.");
        }

        if (!controller.signal.aborted) {
          setChamado(resposta.data);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setErro(
            error.response?.status === 404
              ? "Chamado nao encontrado."
              : error.response?.status === 401
                ? "Sessao invalida. Entre novamente."
                : "Nao foi possivel carregar os detalhes."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setCarregando(false);
        }
      }
    }

    buscarDetalhes();

    return () => controller.abort();
  }, [chamadoId]);

  if (carregando) {
    return <Mensagem>Carregando detalhes...</Mensagem>;
  }

  if (erro) {
    return <Mensagem tipo="erro">{erro}</Mensagem>;
  }

  if (!chamado) {
    return null;
  }

  return (
    <section className="detalhes-chamado">
      <h4>Detalhes do chamado</h4>
      <p><strong>Titulo:</strong> {chamado.titulo}</p>
      <p><strong>Descricao:</strong> {chamado.descricao}</p>
      <p><strong>Categoria:</strong> {chamado.categoria}</p>
      <p><strong>Prioridade:</strong> {chamado.prioridade}</p>
      <p><strong>Status:</strong> {chamado.status}</p>
      <p>
        <strong>Criado em:</strong>{" "}
        {new Date(chamado.createdAt).toLocaleString("pt-BR")}
      </p>
      <p>
        <strong>Atualizado em:</strong>{" "}
        {new Date(chamado.updatedAt).toLocaleString("pt-BR")}
      </p>
    </section>
  );
}
