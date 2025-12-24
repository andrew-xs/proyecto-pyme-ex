export default function HomePage() {
  return (
    <section className="card">
      <h1>CumplePyme MVP</h1>
      <p>Gestiona cumplimiento municipal y regulatorio en un solo lugar.</p>
      <div className="actions">
        <a className="btn" href="/auth/login">Ingresar</a>
        <a className="btn secondary" href="/auth/register">Crear cuenta</a>
      </div>
    </section>
  );
}
