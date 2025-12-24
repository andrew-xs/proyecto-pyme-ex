export default function LoginPage() {
  return (
    <section className="card">
      <h1>Ingresar</h1>
      <label className="label">Email</label>
      <input className="input" type="email" placeholder="tu@email.com" />
      <label className="label">Contrasena</label>
      <input className="input" type="password" placeholder="********" />
      <button className="btn">Entrar</button>
      <div style={{ marginTop: "12px" }}>
        <a href="/auth/forgot">Olvide mi clave</a>
      </div>
    </section>
  );
}
