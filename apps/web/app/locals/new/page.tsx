export default function NewLocalPage() {
  return (
    <section className="card">
      <h1>Nuevo Local - Onboarding</h1>
      <label className="label">Nombre del local</label>
      <input className="input" type="text" placeholder="Local principal" />
      <label className="label">Direccion</label>
      <input className="input" type="text" placeholder="Calle 123" />
      <label className="label">Comuna</label>
      <select className="input">
        <option>Tome</option>
        <option>Penco</option>
        <option>Lirquen</option>
        <option>Concepcion</option>
        <option>Talcahuano</option>
        <option>San Pedro de la Paz</option>
      </select>
      <label className="label">Tiene local fisico?</label>
      <select className="input">
        <option>Si</option>
        <option>No</option>
      </select>
      <label className="label">Manipula o vende alimentos?</label>
      <select className="input">
        <option>Si</option>
        <option>No</option>
      </select>
      <label className="label">Transporte remunerado?</label>
      <select className="input">
        <option>Si</option>
        <option>No</option>
      </select>
      <label className="label">Obras o cambio de destino?</label>
      <select className="input">
        <option>Si</option>
        <option>No</option>
      </select>
      <button className="btn">Crear local</button>
    </section>
  );
}
