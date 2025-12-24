export default function RegisterPage() {
  return (
    <section className="card">
      <h1>Crear cuenta</h1>
      <label className="label">Nombre</label>
      <input className="input" type="text" placeholder="Nombre completo" />
      <label className="label">Email</label>
      <input className="input" type="email" placeholder="tu@email.com" />
      <label className="label">Contrasena</label>
      <input className="input" type="password" placeholder="********" />
      <button className="btn">Registrarme</button>
    </section>
  );
}
