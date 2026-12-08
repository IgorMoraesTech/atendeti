import { useState } from "react";
import api from "../services/api";
import Mensagem from "./Mensagem";
import "./ExcluirChamado.css";

export default function ExcluirChamado({ chamadoId, onExcluido }) {
  const [excluindo, setExcluindo] = useState(false);
  const [erro, setErro] = useState("");

  async function excluir() {
    if (excluindo) return;

    const confirmou = window.confirm(
      "Tem certeza de que deseja excluir este chamado?"
    );

    if (!confirmou) return;

    setErro("");
    setExcluindo(true);

    try {
      await api.delete(`/chamados/${chamadoId}`);
      onExcluido(chamadoId);
    } catch (error) {
      setErro(
        error.response?.data?.mensagem ||
        "Não foi possível excluir o chamado. Tente novamente."
      );
    } finally {
      setExcluindo(false);
    }
  }

  return (
    <div className="exclusao-chamado">
      <button
        type="button"
        className="botao-excluir"
        onClick={excluir}
        disabled={excluindo}
      >
        {excluindo ? "Excluindo..." : "Excluir chamado"}
      </button>

      {erro && <Mensagem tipo="erro">{erro}</Mensagem>}
    </div>
  );
}
