export default function DashboardPage() {
  return (
    <section>
      <h1>Mi Cumplimiento</h1>
      <div className="grid">
        <div className="kpi">
          <strong>Semaforo</strong>
          <p>Verde - todo al dia</p>
        </div>
        <div className="kpi">
          <strong>Pendientes</strong>
          <p>0</p>
        </div>
        <div className="kpi">
          <strong>Vencidos</strong>
          <p>0</p>
        </div>
      </div>
      <div style={{ marginTop: "24px" }} className="card">
        <h2>Proximos eventos</h2>
        <table className="table">
          <thead>
            <tr>
              <th>Item</th>
              <th>Fecha</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Patente municipal</td>
              <td>31/03/2025</td>
              <td>OK</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
