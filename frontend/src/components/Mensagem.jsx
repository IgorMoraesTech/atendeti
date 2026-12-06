export default function Mensagem({ tipo = "info", children }) {
  return (
    <div className={`mensagem mensagem-${tipo}`} role="status">
      {children}
    </div>
  );
}
