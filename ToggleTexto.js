function ToggleTexto() {
  const [mostrarTexto, setMostrarTexto] = React.useState(false);
  return (
    <div>
      <button onClick={() => setMostrarTexto(!mostrarTexto)}>
        {mostrarTexto ? "Ocultar Texto" : "Mostrar Texto"}
      </button>
      {mostrarTexto && <p>Este é o texto que pode ser ocultado.</p>}
    </div>
  );
}