export default function LocalDetailPage() {
  return (
    <section>
      <h1>Local Principal</h1>
      <div className="grid">
        <div className="kpi">
          <strong>Semaforo</strong>
          <p>Amarillo</p>
        </div>
        <div className="kpi">
          <strong>Proximos 30 dias</strong>
          <p>2</p>
        </div>
      </div>
      <div className="card" style={{ marginTop: "24px" }}>
        <h2>Checklist</h2>
        <table className="table">
          <thead>
            <tr>
              <th>Requisito</th>
              <th>Estado</th>
              <th>Vencimiento</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Inicio de actividades SII</td>
              <td>DONE</td>
              <td>-</td>
            </tr>
            <tr>
              <td>Patente municipal</td>
              <td>IN_PROGRESS</td>
              <td>31/03/2025</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
