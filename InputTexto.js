function InputTexto() {
  const [texto, setTexto] = React.useState("");
  return (
    <div>
      <h2>Digite algo:</h2>
      <input type="text" value={texto} onChange={(e) => setTexto(e.target.value)} />
      <p>Você digitou: {texto}</p>
    </div>
  );
}