export default function ForgotPage() {
  return (
    <section className="card">
      <h1>Recuperar clave</h1>
      <label className="label">Email</label>
      <input className="input" type="email" placeholder="tu@email.com" />
      <button className="btn">Enviar enlace</button>
    </section>
  );
}
