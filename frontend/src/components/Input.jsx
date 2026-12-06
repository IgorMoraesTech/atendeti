export default function Input({ label, id, type = "text", ...props }) {
  return (
    <div className="input-group">
      <label htmlFor={id}>{label}</label>

      <input
        id={id}
        type={type}
        {...props}
      />
    </div>
  );
}
