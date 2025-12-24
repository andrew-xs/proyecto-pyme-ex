export default function DocumentsPage() {
  return (
    <section className="card">
      <h1>Documentos</h1>
      <label className="label">Tipo de documento</label>
      <input className="input" placeholder="Patente municipal" />
      <label className="label">Archivo</label>
      <input className="input" type="file" />
      <button className="btn">Subir</button>
    </section>
  );
}
